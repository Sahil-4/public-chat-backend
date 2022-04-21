const fs = require('fs');
require('dotenv').config();
const app = require("express")();
const { Server } = require("socket.io");
const httpServer = require("http").createServer(app);

let users = [];
const Chat_room = "Public-Chat";

const io = new Server(httpServer, {
    cors: {
        origin: ["https://a-public-chat.web.app", "http://localhost:3000"],
        methods: ["GET", "POST"],
        allowedHeaders: ["my-custom-header"],
        credentials: true
    }
});

io.on("connection", (socket) => {
    fs.appendFile('logs.txt', `New connection from ${socket.handshake.address} with socket id : ${socket.id} at  ${socket.handshake.time}\n`, (err) => {
        if (err) console.log(err);
    });

    socket.on('join-chat', (name) => {
        users.push({ socketID: socket.id, name: name });
        socket.join(Chat_room);
        io.to(Chat_room).emit('users', users);
        fs.appendFile('logs.txt', `Socket id : ${socket.id} with name ${name} joined Public-Chat at ${socket.handshake.time}\n`, (err) => {
            if (err) console.log(err);
        });
    });

    socket.on('send-chat', (data) => {
        socket.to(Chat_room).emit('recv-chat', data);
        fs.appendFile('logs.txt', `with Socket id : ${socket.id} ${data.author} sending message : ${data.message} in Public-Chat at ${socket.handshake.time}\n`, (err) => {
            if (err) console.log(err);
        });
    })

    socket.on('disconnect', () => {
        socket.leave(Chat_room);
        for (let i = 0; i < users.length; i++) {
            if (users[i].socketID == socket.id) {
                users.splice(i, 1);
            }
        }
        fs.appendFile('logs.txt', `Socket id : ${socket.id} disconnected at ${socket.handshake.time}\n`, (err) => {
            if (err) console.log(err);
        });
        io.to(Chat_room).emit('users', users);
    });
});

app.get('/', (req, res) => {
    res.send("hey there!");
});

httpServer.listen(process.env.PORT || 5500, () => console.log(`Server is running on port ${process.env.PORT || 5500}`));
