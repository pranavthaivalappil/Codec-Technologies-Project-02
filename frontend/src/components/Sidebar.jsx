import React from 'react';

const ROOM_OPTIONS = ['General', 'Tech Room', 'Gaming Hub', 'Random Chat', 'Design Lounge'];

export default function Sidebar({ currentUser, currentRoom, onlineUsers, onRoomChange, socketConnected }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="sidebar-logo">WeConnect</span>
        <div 
          className={`connection-status ${socketConnected ? 'connected' : ''}`}
          title={socketConnected ? 'Connected to live relay server' : 'Disconnected from server'}
        />
      </div>

      <div className="sidebar-content">
        <div>
          <div className="section-title">Rooms</div>
          <div className="room-list">
            {ROOM_OPTIONS.map((rm) => (
              <button
                key={rm}
                className={`room-item ${currentRoom === rm ? 'active' : ''}`}
                style={{ width: '100%', border: 'none', textAlign: 'left', font: 'inherit', color: 'inherit' }}
                onClick={() => currentRoom !== rm && onRoomChange(rm)}
              >
                <span className="room-icon">#</span>
                <span>{rm}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="section-title">Online In Room ({onlineUsers.length})</div>
          <div className="user-list">
            {onlineUsers.map((user) => (
              <div key={user.id} className="user-card">
                <div className="user-card-avatar">{user.avatar}</div>
                <div className="user-card-name">
                  {user.username} {user.username === currentUser.username && <span style={{ opacity: 0.6 }}>(You)</span>}
                </div>
                <div className="user-dot" />
              </div>
            ))}
            {onlineUsers.length === 0 && (
              <div style={{ color: 'var(--text-muted)', fontSize: '13px', fontStyle: 'italic' }}>
                No active users
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="user-avatar">{currentUser.avatar}</div>
        <div className="user-details">
          <div className="user-name">{currentUser.username}</div>
          <div className="user-room">in #{currentRoom}</div>
        </div>
      </div>
    </aside>
  );
}
