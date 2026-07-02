// normal http server
// default package
// one to millions of messages per second, and the other to handle incoming messages from Redis channels. This separation of concerns helps to improve performance and scalability in a distributed system.
import http from 'node:http' ;
import fs from 'node:fs/promises';
import path from 'path';
import { redisPublish , redisSubscribe } from './connection.js' ;

import {WebSocketServer} from 'ws' ;
const PORT = process.env.PORT ?? 9000 ;
const REDIS_CHANNEL = 'chat-messages' ;

// for handling the normal http request
// normal http server
// this will read the index file and send to server
const httpServer = http.createServer(async function (req,res) {
    const indexFile = await fs.readFile(path.resolve('./index.html'),'utf-8') // 'utf-8' this is encoding
    res.setHeader('Content-Type','text/html');
    return res.end(indexFile);
});

const wsServer = new WebSocketServer({ server : httpServer});

// client make the connection this will worked
// upgrade request (in websocket server)
// this is the flow of the message in horizontal scaling chat application
// server 1 -> redis publish -> redis subscribe -> server 2 -> client

// redis subscribe to the channel, so that it can receive messages from other servers
redisSubscribe.subscribe(REDIS_CHANNEL);
redisSubscribe.on('message', (channel, message) => {
    console.log(`Received message from Redis channel ${channel}: ${message}`);
    // broadcast the message to all connected clients on this server
    if(channel === REDIS_CHANNEL) {
        wsServer.clients.forEach(client => {
            client.send(message.toString());
        });
    }
});
wsServer.on('connection' , (websocket) =>{
    console.log(`Websocket Connection ...`);
    websocket.on('message',async (data) =>{
        console.log(`Websocket message recv ...`, data.toString());
        // relay the meaasage to the redis borker, so that it can be broadcasted to all the connected clients across different servers
        console.log(`Relaying Publishing message to Redis channel ...`);
        await redisPublish.publish(REDIS_CHANNEL, data.toString());
    })
})
// export PORT=9001 && node index.js 
// export PORT=9000 && node index.js
httpServer.listen(PORT , () =>{
    console.log(`Server is running on http://localhost:${PORT}`);
})