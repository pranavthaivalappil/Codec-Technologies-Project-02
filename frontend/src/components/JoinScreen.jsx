import React, { useState } from 'react';

const AVATAR_OPTIONS = ['🦊', '🐱', '🐼', '🐨', '🦁', '🐯', '🐸', '🐙', '🐵', '🦄', '🐰', '🐔'];
const ROOM_OPTIONS = ['General', 'Tech Room', 'Gaming Hub', 'Random Chat', 'Design Lounge'];

export default function JoinScreen({ onJoin }) {
  const [username, setUsername] = useState('');
  const [avatar, setAvatar] = useState(AVATAR_OPTIONS[0]);
  const [room, setRoom] = useState(ROOM_OPTIONS[0]);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('Please choose a username');
      return;
    }
    if (username.trim().length > 15) {
      setError('Username must be 15 characters or less');
      return;
    }
    setError('');
    onJoin({ username: username.trim(), avatar, room });
  };

  return (
    <div className="join-container">
      <div className="join-card glass-panel">
        <div className="brand-header">
          <h1 className="brand-logo">WeConnect</h1>
          <p className="brand-tagline">Real-time bi-directional conversation portal</p>
        </div>

        <form onSubmit={handleSubmit} className="join-card" style={{ padding: 0, gap: '20px', boxShadow: 'none', background: 'none', border: 'none', backdropFilter: 'none' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              className="text-input"
              placeholder="Enter username..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              maxLength={15}
              autoComplete="off"
            />
            {error && <span style={{ color: 'var(--accent)', fontSize: '13px' }}>{error}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Select Avatar</label>
            <div className="avatar-grid">
              {AVATAR_OPTIONS.map((av) => (
                <button
                  type="button"
                  key={av}
                  className={`avatar-option ${avatar === av ? 'selected' : ''}`}
                  onClick={() => setAvatar(av)}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="room">Select Chat Room</label>
            <select
              id="room"
              className="select-input"
              value={room}
              onChange={(e) => setRoom(e.target.value)}
            >
              {ROOM_OPTIONS.map((rm) => (
                <option key={rm} value={rm}>
                  {rm}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>
            Enter WeConnect
          </button>
        </form>
      </div>
    </div>
  );
}
