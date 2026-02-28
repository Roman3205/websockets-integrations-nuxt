import { Server, type ServerOptions } from "socket.io";
import type { H3Event } from 'h3';
// import { createAdapter } from "@socket.io/mongo-adapter";
// import { MongoClient } from "mongodb";

// const DB = "mydb";
// const COLLECTION = "socket.io-adapter-events";

// const mongoClient = new MongoClient("mongodb+srv://Roman:Pe2-tsV-gNE-aLN@cluster0.eqkb4rg.mongodb.net/");

// mongoClient.connect();

const options: Partial<ServerOptions> = {
    path: '/api/io/socket.io',
    serveClient: false,
    cors: {
        // origin: ['http://localhost:3009']
    }
}

export const io = new Server(options)

// try {
//     mongoClient.db(DB).createCollection(COLLECTION, {
//     capped: true,
//     size: 1e6
//   });
// } catch (e) {
//   // collection already exists
// }
// const mongoCollection = mongoClient.db(DB).collection(COLLECTION);

// io.adapter(createAdapter(mongoCollection));
// io.listen(3000);

export function initSocket(event: H3Event) {
    // const io = new Server(event.node.res.socket?.server, options)
    io.attach(event.node.res.socket?.server)
    io.of('/chat').use((socket, next) => {
            console.log(socket.handshake)
            next()
        })
    io.of("/chat").on('connection', (socket) => {
        console.log(socket)
        // socket.on('hello', () => {
        //     socket.emit('hi', {message: 'data'})
        // })
        socket.join('test')
        io.to('test').emit('connected', {message: 'for all in test room'}) // if have namespace - mark it (io - global except namespaces)
        io.emit('connected', {message: 'for all'}) // if have namespace - mark it (io - global except namespaces)
        socket.to('test').emit('connected', {message: 'for all in test room except connecting one'})
        socket.broadcast.emit('connected', {message: 'for all except connecting one'})
        socket.broadcast.to('test').emit('connected', {message: 'for all in test room except connecting one'})
        socket.emit('connected', {message: 'for connecting one'})
        socket.on('message', (data) => {
            console.log(data)
        })
    })
}