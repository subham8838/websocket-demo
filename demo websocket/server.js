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
        console.log(`Websocket message rec ...`, data.toString());
        // send message by the server
        // this will send that message only for same client . not for all the client 
        websocket.send('pong hello from server ...');
    })
})
httpServer.listen(PORT , () =>{
    console.log(`Server is running on http://localhost:${PORT}`);
})