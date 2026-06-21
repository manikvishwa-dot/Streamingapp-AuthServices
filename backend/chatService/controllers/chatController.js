const Message = require('../models/Message');

exports.sendMessage = async (req, res) => {
    try {
        const message = await Message.create({
            senderId: req.body.senderId,
            receiverId: req.body.receiverId,
            message: req.body.message
        });

        res.status(201).json(message);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getMessages = async (req, res) => {
    try {
        const messages = await Message.find();

        res.status(200).json(messages);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};