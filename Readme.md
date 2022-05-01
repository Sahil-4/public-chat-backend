# Public Chat Backend

> Node JS server for Public Chat created with express and socketIO

Hostes at : https://public-chat-backend.herokuapp.com/

## Installation

1. `git clone https://github.com/Sahil-4/public-chat-backend.git`
2. `cd public-chat-backend`
3. `npm i`
4. `npm run start`

## Routes

1. path : '/'
   type : get
   response : hey there!

## Socket IO Events

#### Client

1. `socket.on('connect', () => {...})`

2. `socket.emit('join-chat', Name);`

3. `socket.on('users', (users) => {...})`

4. `socket.emit('send-chat', ({ message: message, author: name, timestamp: timestamp}));`

5. `socket.on('recv-chat', (Data) => {...})`

6. `socket.on('connect_error', (err) => {...})`

#### Server

1. `socket.on('join-chat', String-name) => {...});`

2. `io.to(Chat_room).emit('users', users-array);`

3. `socket.on('send-chat', (data) => {...});`

4. `socket.to(Chat_room).emit('recv-chat', data);`

5. `socket.on('disconnect', () => {...});`

### Socket IO Events Usage

`socket.emit('event-name', data);`

`socket.on('event-name', (data) => {...});`
