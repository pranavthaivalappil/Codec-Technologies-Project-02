const Message = require('../models/Message');
const { getIsMemoryDb, getMemoryDb } = require('../config/db');

// Registry of connected users: socketId -> { username, room, avatar, status }
const activeUsers = new Map();

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log(`🔌 New client connected: ${socket.id}`);

    // Helper: broadcast the updated user list for a specific room
    const emitRoomUsers = (room) => {
      const users = [];
      activeUsers.forEach((user, id) => {
        if (user.room.toLowerCase() === room.toLowerCase()) {
          users.push({
            id,
            username: user.username,
            avatar: user.avatar,
            status: user.status
          });
        }
      });
      io.to(room).emit('room_users', users);
    };

    // User joins a chat room
    socket.on('join_room', ({ username, room, avatar }) => {
      if (!username || !room) return;

      const previousUserSession = activeUsers.get(socket.id);

      // If switching rooms, leave the previous one first
      if (previousUserSession && previousUserSession.room !== room) {
        const prevRoom = previousUserSession.room;
        socket.leave(prevRoom);
        
        // System message to previous room
        io.to(prevRoom).emit('message', {
          room: prevRoom,
          username: 'System',
          avatar: 'system',
          text: `${username} has left the room.`,
          timestamp: new Date()
        });

        // Update list for the old room
        activeUsers.delete(socket.id);
        emitRoomUsers(prevRoom);
      }

      // Join the new room
      socket.join(room);
      activeUsers.set(socket.id, { username, room, avatar, status: 'online' });
      console.log(`👤 User [${username}] joined room [${room}]`);

      // Broadcast entry message to the room
      io.to(room).emit('message', {
        room,
        username: 'System',
        avatar: 'system',
        text: `${username} has joined the room.`,
        timestamp: new Date()
      });

      // Send list of active users in room
      emitRoomUsers(room);
    });

    // Message sent by a user
    socket.on('send_message', async ({ username, room, avatar, text }) => {
      if (!username || !room || !text) return;

      const newMessageData = {
        room,
        username,
        avatar,
        text,
        timestamp: new Date()
      };

      try {
        let savedMessage;
        if (getIsMemoryDb()) {
          const db = getMemoryDb();
          db.messages.push(newMessageData);
          savedMessage = newMessageData;
        } else {
          const messageDoc = new Message(newMessageData);
          savedMessage = await messageDoc.save();
        }

        // Broadcast message to everyone in the room
        io.to(room).emit('message', savedMessage);
      } catch (err) {
        console.error('Error saving message:', err.message);
        // Fallback: emit unsaved message to room so user experience is not broken
        io.to(room).emit('message', {
          ...newMessageData,
          error: 'Message could not be saved, but was broadcasted.'
        });
      }
    });

    // Real-time typing indicators
    socket.on('typing', ({ username, room, isTyping }) => {
      if (!room) return;
      socket.to(room).emit('typing_status', { username, isTyping });
    });

    // Disconnect event lifecycle
    socket.on('disconnect', () => {
      const user = activeUsers.get(socket.id);
      if (user) {
        const { username, room } = user;
        console.log(`🔌 Client disconnected: ${socket.id} (${username})`);
        
        activeUsers.delete(socket.id);

        // System notification in room
        io.to(room).emit('message', {
          room,
          username: 'System',
          avatar: 'system',
          text: `${username} has left the room.`,
          timestamp: new Date()
        });

        // Broadcast updated room presence
        emitRoomUsers(room);
      } else {
        console.log(`🔌 Unknown client disconnected: ${socket.id}`);
      }
    });
  });
};
