// normal http server
// default package
import http from 'node:http' ;
import fs from 'node:fs/promises';
import path from 'path';

import {WebSocketServer} from 'ws' ;
const PORT = process.env.PORT ?? 9000 ;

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
wsServer.on('connection' , (websocket) =>{
    console.log(`Websocket Connection ...`);
    websocket.on('message',(data) =>{
        console.log(`Websocket message recv ...`, data.toString());
        // we send that message only for same client 
        // websocket.send(data.toString());
        // but we have to send msg all the connected client 
        // broadCast the msg to all the client connected ...
        wsServer.clients.forEach(client => {
            client.send(data.toString());
        })
    })
})
httpServer.listen(PORT , () =>{
    console.log(`Server is running on http://localhost:${PORT}`);
})