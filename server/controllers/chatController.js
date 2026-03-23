const Chat = require("../models/Chat");

exports.sendMessage = async (req, res) => {
    try {
        const { message } = req.body;
        let botReply = "Sorry, samajh nahi aaya 😅";

        if (message.toLowerCase().includes("hello")) {
            botReply = "Hello bro! Kaise ho?";
        }

        const chat = await Chat.create({ message, response: botReply });
        res.json(chat);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
};