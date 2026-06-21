require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const http = require('http');
const { Server } = require('socket.io');
const Message = require('./models/Message');

const app = express();

app.use(express.json());

/* ADD THIS BLOCK HERE */
app.get('/', (req, res) => {
    res.send('Chat Service Running Successfully');
});

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('MongoDB Connected');
})
.catch((err) => {
    console.log(err);
});

app.use(
    '/api/chat',
    require('./routes/chatRoutes')
);

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: '*'
    }
});

io.on('connection', (socket) => {
    console.log(`User Connected: ${socket.id}`);

    socket.on('send_message', async (data) => {
        try {
            const savedMessage = await Message.create({
                senderId: data.senderId,
                receiverId: data.receiverId,
                message: data.message
            });

            console.log('Message Saved:', savedMessage);

            io.emit('receive_message', savedMessage);

        } catch (error) {
            console.error(error);
        }
    });

    socket.on('disconnect', () => {
        console.log(`User Disconnected: ${socket.id}`);
    });
});

const PORT = process.env.PORT || 5002;

server.listen(PORT, () => {
    console.log(`Chat Service Running on Port ${PORT}`);
});