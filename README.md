# WeConnect 🌐

WeConnect is a high-performance, real-time bi-directional chat application built with **React**, **Node.js**, **Socket.io**, and **MongoDB**. It features a modern, interactive dark glassmorphic design system and is built with separation of concerns between socket logic and API routing.

---

## 📸 Screenshots

> [!TIP]
> To display screenshots on GitHub, save your images in a folder named `screenshots/` at the root of this project, name them accordingly, and they will render below.

| Setup & Join Screen | Active Chat Room & Presence |
|:---:|:---:|
| ![Join Screen](./screenshots/join_screen.png) | ![Chat Interface](./screenshots/chat_room.png) |

---

## ✨ Key Features

- ⚡ **Real-Time Bi-Directional Messaging**: Zero-latency communications using WebSocket streams managed via Socket.io.
- 👥 **User Presence Tracking**: Live online presence lists showing users currently active inside the chosen room.
- 💬 **Socket Rooms Isolation**: Multi-room environment (General, Tech Room, Gaming Hub, Design Lounge, Random Chat) with strict traffic isolation.
- 💾 **Persistent Messages with Fallback**: Full MongoDB integration for message history. If MongoDB is offline, the backend automatically launches a memory-based fallback cache.
- ⌨️ **Real-Time Typing Indicators**: Visual signals showing when other users are currently typing in the channel.
- 🕒 **Timestamped Messages**: Automatically formats messages with local time indicators and custom avatars.
- 🔮 **Premium Glassmorphic UI**: Custom built entirely with HTML5 and Vanilla CSS containing Outfit typography, interactive states, and entrance animations.
- 🏗️ **Architectural Separation**: Clean division of Express API routers (REST) and WebSocket event lifecycle hooks.

---

## 📂 Project Architecture

```
weconnect/
├── backend/
│   ├── config/db.js          # MongoDB connection & Memory Database fallback
│   ├── models/Message.js     # Mongoose Message Schema definition
│   ├── routes/messages.js    # Express REST API for history logs
│   ├── sockets/chatSocket.js # Socket.io lifecycle, room, and presence events
│   ├── .env                  # Environment configurations
│   ├── server.js             # Express & HTTP Server initialization
│   └── package.json          # Node dependencies and scripts
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── JoinScreen.jsx   # Nickname selection & avatar card picker
    │   │   ├── Sidebar.jsx      # Channel list & active presence tracker
    │   │   └── ChatWindow.jsx   # Message list, typing indicators & inputs
    │   ├── index.css            # Dark glassmorphic stylesheet variables
    │   ├── App.jsx              # Socket connections & REST routing triggers
    │   └── main.jsx             # React entry point
    ├── index.html            # Main viewport structure & SEO meta headers
    └── package.json          # Frontend packages & scripts
```

---

## 🛠️ Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- Optional: [MongoDB](https://www.mongodb.com/) (If not running, the application will default to the in-memory store)

### 1. Run the Backend Server
1. Navigate into the backend folder:
   ```bash
   cd backend
   ```
2. Configure `.env` file (if you have a custom MongoDB URI):
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/weconnect
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   node server.js
   ```
   *The server runs on `http://localhost:5000`.*

---

### 2. Run the Frontend Client
1. Open a new terminal tab and navigate into the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React app:
   ```bash
   npm run dev
   ```
   *The interface runs on `http://localhost:5173`.*

---

## 🧪 Verification & Manual Testing

1. Open two separate web browser windows side-by-side at `http://localhost:5173`.
2. Set Username `Alice` on Window 1, select a **panda (🐼)** avatar, choose room `General`, and join.
3. Set Username `Bob` on Window 2, select a **fox (🦊)** avatar, choose room `General`, and join.
4. **Presence Check**: Observe that both user cards are immediately listed in the "Online In Room" sidebar.
5. **Typing Check**: Type a message in Bob's box; verify Alice's screen displays a typing animation reading `"Bob is typing..."`.
6. **Chat Isolation Check**: Switch Alice to `Tech Room`. Send a message from Bob in `General`. Verify that Alice does not receive messages from `General` while in `Tech Room`.
