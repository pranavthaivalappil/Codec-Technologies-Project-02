import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import JoinScreen from './components/JoinScreen';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function App() {
  const [user, setUser] = useState(null);
  const [room, setRoom] = useState('General');
  const [messages, setMessages] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [socketConnected, setSocketConnected] = useState(false);
  const [activeTypers, setActiveTypers] = useState([]);
  
  const socketRef = useRef(null);

  // Connection lifecycle + Socket Event handlers
  useEffect(() => {
    if (!user) return;

    console.log(`Connecting socket to: ${API_BASE}`);
    const socket = io(API_BASE);
    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('🔌 Socket connection established successfully.');
      setSocketConnected(true);
      
      // Send join event
      socket.emit('join_room', {
        username: user.username,
        avatar: user.avatar,
        room
      });
    });

    socket.on('disconnect', () => {
      console.log('🔌 Socket server disconnected.');
      setSocketConnected(false);
    });

    socket.on('message', (message) => {
      // Direct message routing validation
      if (message.room.toLowerCase() === room.toLowerCase()) {
        setMessages((prev) => [...prev, message]);
      }
    });

    socket.on('room_users', (users) => {
      setOnlineUsers(users);
    });

    socket.on('typing_status', ({ username, isTyping }) => {
      setActiveTypers((prev) => {
        if (isTyping) {
          if (prev.includes(username)) return prev;
          return [...prev, username];
        } else {
          return prev.filter((name) => name !== username);
        }
      });
    });

    // Cleanup connection
    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [user, room]);

  // Fetch Message history from API on room change
  useEffect(() => {
    if (!user) return;

    const fetchHistory = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/messages/${encodeURIComponent(room)}`);
        if (res.ok) {
          const history = await res.json();
          setMessages(history);
        } else {
          console.error('Failed to retrieve history logs.');
        }
      } catch (err) {
        console.error('API Fetch error:', err);
      }
    };

    fetchHistory();
    setActiveTypers([]); // Reset typing state on room swap
  }, [user, room]);

  const handleJoin = (joinedUser) => {
    setUser({ username: joinedUser.username, avatar: joinedUser.avatar });
    setRoom(joinedUser.room);
  };

  const handleSendMessage = (text) => {
    if (socketRef.current && socketConnected) {
      socketRef.current.emit('send_message', {
        username: user.username,
        avatar: user.avatar,
        room,
        text
      });
    }
  };

  const handleTyping = (isTyping) => {
    if (socketRef.current && socketConnected) {
      socketRef.current.emit('typing', {
        username: user.username,
        room,
        isTyping
      });
    }
  };

  const handleRoomChange = (newRoom) => {
    setRoom(newRoom);
  };

  if (!user) {
    return <JoinScreen onJoin={handleJoin} />;
  }

  return (
    <div className="app-layout glass-panel">
      <Sidebar
        currentUser={user}
        currentRoom={room}
        onlineUsers={onlineUsers}
        onRoomChange={handleRoomChange}
        socketConnected={socketConnected}
      />
      <ChatWindow
        currentUser={user}
        currentRoom={room}
        messages={messages}
        onSendMessage={handleSendMessage}
        onTyping={handleTyping}
        activeTypers={activeTypers}
      />
    </div>
  );
}
