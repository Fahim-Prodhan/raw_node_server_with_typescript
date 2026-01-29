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
    if(req.url == '/api' && req.method == "GET"){
        res.writeHead(200,{'content-type': 'application/json'});
        res.end(JSON.stringify({
            message: "Server Health status ok",
            path:req.url
        }));
    }

    if(req.url == "/api/users", req.method == "POST"){
        // const user = {
        //     id: 1,
        //     name: "fahim"
        // }
        let body = '';
        // listen for data chunk
        req.on('data', chunk=>{
            body += chunk.toString();
        })

        req.on('end',()=>{
            console.log(JSON.parse(body))
            res.end(body)
        })

        // res.writeHead(201, {"content-type":'application/json'});
        // res.end(JSON.stringify(
        //     {
        //         message: 'Data is processing...'
        //     }
        // ))
    }
}

) 

server.listen(myConfig.port, ()=>{
    console.log(`server is running on ${myConfig.port}`);
    
})