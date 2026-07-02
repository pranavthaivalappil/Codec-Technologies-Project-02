import React, { useState, useEffect, useRef } from 'react';

export default function ChatWindow({ currentUser, currentRoom, messages, onSendMessage, onTyping, activeTypers }) {
  const [text, setText] = useState('');
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, activeTypers]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    onSendMessage(text.trim());
    setText('');
    
    // Stop typing indicator on submission
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    onTyping(false);
  };

  const handleInputChange = (e) => {
    setText(e.target.value);
    
    // Broadcast active typing status
    onTyping(true);

    // Timeout typing indicator after 2 seconds of inactivity
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      onTyping(false);
    }, 2000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  const formatTime = (isoString) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '';
    }
  };

  // Exclude current user from typing lists
  const otherTypers = activeTypers.filter(name => name !== currentUser.username);

  return (
    <div className="chat-window">
      <div className="chat-header">
        <div className="chat-header-info">
          <div className="chat-header-title">#{currentRoom}</div>
          <div className="chat-header-subtitle">Live room broadcast channel</div>
        </div>
      </div>

      <div className="messages-container">
        {messages.map((msg, index) => {
          const isSystem = msg.username === 'System';
          const isOutgoing = msg.username === currentUser.username;

          if (isSystem) {
            return (
              <div key={index} className="message-wrapper system">
                <div className="message-bubble">
                  <div className="message-text">{msg.text}</div>
                </div>
              </div>
            );
          }

          return (
            <div key={index} className={`message-wrapper ${isOutgoing ? 'outgoing' : 'incoming'}`}>
              <div className="message-avatar">{msg.avatar}</div>
              <div className="message-bubble">
                <div className="message-meta">
                  <span className="message-sender">{msg.username}</span>
                  <span className="message-time">{formatTime(msg.timestamp)}</span>
                </div>
                <div className="message-text">{msg.text}</div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {otherTypers.length > 0 && (
        <div className="typing-box">
          <div className="dot-animation">
            <span />
            <span />
            <span />
          </div>
          <span>
            {otherTypers.join(', ')} {otherTypers.length === 1 ? 'is' : 'are'} typing...
          </span>
        </div>
      )}

      <div className="chat-input-area">
        <form onSubmit={handleSubmit} className="chat-form">
          <textarea
            className="chat-input"
            placeholder={`Message #${currentRoom}...`}
            value={text}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
          />
          <button type="submit" className="btn-send" aria-label="Send Message">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
