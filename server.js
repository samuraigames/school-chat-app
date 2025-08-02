const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');
const { MongoClient } = require('mongodb');

const MONGO_URI = 'mongodb://localhost:27017'; // Change if using remote MongoDB
const DB_NAME = 'chatapp';
let db, usersCollection;

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Connect to MongoDB
MongoClient.connect(MONGO_URI, { useUnifiedTopology: true })
    .then(client => {
        db = client.db(DB_NAME);
        usersCollection = db.collection('users');
        console.log('Connected to MongoDB');
    })
    .catch(err => {
        console.error('Failed to connect to MongoDB', err);
        process.exit(1);
    });

// Account update endpoint
app.post('/account', async (req, res) => {
    const { oldEmail, oldUsername, newEmail, newUsername } = req.body;
    if (!usersCollection) {
        return res.json({ success: false, message: 'Database not ready.' });
    }
    try {
        const user = await usersCollection.findOne({ email: oldEmail, username: oldUsername });
        if (!user) {
            return res.json({ success: false, message: 'User not found.' });
        }
        // Check if new email/username already exists (and is not the current user)
        const conflict = await usersCollection.findOne({
            $or: [ { email: newEmail }, { username: newUsername } ],
            $nor: [ { email: oldEmail, username: oldUsername } ]
        });
        if (conflict) {
            return res.json({ success: false, message: 'Email or username already taken.' });
        }
        await usersCollection.updateOne(
            { email: oldEmail, username: oldUsername },
            { $set: { email: newEmail, username: newUsername } }
        );
        res.json({ success: true });
    } catch (err) {
        res.json({ success: false, message: 'Server error.' });
    }
});

// Login endpoint using MongoDB (email + username)
app.post('/login', async (req, res) => {
    const { email, username } = req.body;
    if (!usersCollection) {
        return res.json({ success: false, message: 'Database not ready.' });
    }
    try {
        let user = await usersCollection.findOne({ email, username });
        if (!user) {
            // Create user if not exists
            await usersCollection.insertOne({ email, username });
        }
        res.json({ success: true });
    } catch (err) {
        res.json({ success: false, message: 'Server error.' });
    }
});

// Store connected users
const users = new Map();

// Handle socket connections
io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    // Handle user joining
    socket.on('join', (username) => {
        users.set(socket.id, username);
        socket.broadcast.emit('user joined', {
            username: username,
            message: `${username} joined the chat`,
            timestamp: new Date().toLocaleTimeString()
        });
        
        // Send current users list to all clients
        io.emit('users update', Array.from(users.values()));
    });

    // Handle chat messages
    socket.on('chat message', (data) => {
        const username = users.get(socket.id);
        if (username) {
            io.emit('chat message', {
                username: username,
                message: data.message,
                timestamp: new Date().toLocaleTimeString()
            });
        }
    });

    // Handle typing indicator
    socket.on('typing', (data) => {
        const username = users.get(socket.id);
        if (username) {
            socket.broadcast.emit('typing', {
                username: username,
                isTyping: data.isTyping
            });
        }
    });

    // Handle disconnection
    socket.on('disconnect', () => {
        const username = users.get(socket.id);
        if (username) {
            users.delete(socket.id);
            socket.broadcast.emit('user left', {
                username: username,
                message: `${username} left the chat`,
                timestamp: new Date().toLocaleTimeString()
            });
            
            // Send updated users list to all clients
            io.emit('users update', Array.from(users.values()));
        }
        console.log('User disconnected:', socket.id);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Chat server running on http://localhost:${PORT}`);
});
