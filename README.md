# Chat Application

A modern, real-time chat application built with Node.js, Socket.IO, and vanilla JavaScript.

## Features

- **Real-time messaging** - Messages appear instantly for all connected users
- **User presence** - See who's online in the chat room
- **Typing indicators** - Know when someone is typing
- **Join/leave notifications** - Get notified when users join or leave
- **Responsive design** - Works on desktop and mobile devices
- **Modern UI** - Clean, gradient-based design with smooth animations

## Technologies Used

- **Backend**: Node.js, Express.js, Socket.IO
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Real-time Communication**: WebSockets via Socket.IO

## Installation

1. Make sure you have Node.js installed on your system
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

1. Start the server:
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

2. Open your browser and go to `http://localhost:3000`

3. Enter a username and start chatting!

## How to Use

1. **Join the Chat**: Enter your desired username on the login screen
2. **Send Messages**: Type your message in the input field and press Enter or click Send
3. **See Online Users**: Check the sidebar to see who's currently online
4. **Typing Indicators**: You'll see when others are typing
5. **Leave Chat**: Click the "Leave" button in the header to exit

## Project Structure

```
chat-application/
├── server.js          # Main server file with Socket.IO logic
├── package.json       # Project dependencies and scripts
├── README.md         # This file
└── public/           # Static files served to clients
    ├── index.html    # Main HTML file
    ├── style.css     # Styling and responsive design
    └── script.js     # Client-side JavaScript and Socket.IO logic
```

## Features Explained

- **Real-time Communication**: Uses Socket.IO for bidirectional communication between clients and server
- **User Management**: Tracks connected users and broadcasts join/leave events
- **Message Broadcasting**: All messages are broadcast to all connected clients
- **Typing Detection**: Detects when users are typing and shows indicators to others
- **Responsive Design**: Mobile-friendly interface that adapts to different screen sizes

## Customization

You can easily customize the chat application by:
- Modifying the CSS in `public/style.css` for different themes
- Adding new features in `server.js` and `public/script.js`
- Changing the port in `server.js` (default is 3000)

Enjoy chatting! 🚀
