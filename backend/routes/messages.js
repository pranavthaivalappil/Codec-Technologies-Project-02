const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const { getIsMemoryDb, getMemoryDb } = require('../config/db');

// GET /api/messages/:room
// Retrieve all messages belonging to a room, sorted by timestamp
router.get('/:room', async (req, res) => {
  const { room } = req.params;
  try {
    if (getIsMemoryDb()) {
      const db = getMemoryDb();
      const messages = db.messages
        .filter(m => m.room.toLowerCase() === room.toLowerCase())
        .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
      return res.json(messages);
    } else {
      const messages = await Message.find({ room: { $regex: new RegExp(`^${room}$`, 'i') } })
        .sort({ timestamp: 1 });
      return res.json(messages);
    }
  } catch (error) {
    console.error(`Error fetching messages for room ${room}:`, error.message);
    res.status(500).json({ error: 'Server error fetching message history' });
  }
});

module.exports = router;
