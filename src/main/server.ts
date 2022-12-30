import { Server } from "socket.io";
import { app } from "@/main/app";
import http from "http";

const serverHttp = http.createServer(app);

const io = new Server(serverHttp, {
    path: '/chat/'
});

export { serverHttp, io }
