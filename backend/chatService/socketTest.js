const io = require('socket.io-client');

const socket = io('http://localhost:5002');

socket.on('connect', () => {
    console.log('Connected:', socket.id);

    socket.emit('send_message', {
        senderId: 'user1',
        receiverId: 'user2',
        message: 'Hello from Socket.IO'
    });
});

socket.on('receive_message', (data) => {
    console.log('Received:', data);
});