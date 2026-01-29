import http, { IncomingMessage, Server, ServerResponse } from 'http'
import path from 'path';
import myConfig from './config';


const server:Server = http.createServer((req:IncomingMessage, res:ServerResponse)=>{
    console.log("Server is running...");
    if(req.url == '/' && req.method=='GET'){
        res.writeHead(200,{'content-type': 'application/json'});
        res.end(JSON.stringify({
            message: "Hello from server",
            path:req.url
        }));
    }
}) 

server.listen(myConfig.port, ()=>{
    console.log(`server is running on ${myConfig.port}`);
    
})