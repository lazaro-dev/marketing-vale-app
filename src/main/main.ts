import { io, serverHttp } from "@/main/server";
import * as dotenv from 'dotenv'

dotenv.config()

const envPort: number | null = process.env.PORT ? parseInt(process.env.PORT) : null;
const port: number = envPort || 5000;
const host: string = process.env.HOST || '0.0.0.0';

// io.use((socket, next) => {
//     console.log('Middleware aqui')
//     next();
// });

io.on('connection', (socket) => {
    console.log('a user connected: ', socket.id);
    console.log('data: ', socket.data);
    socket.on("chat", (msg) => console.log('msg: ' + msg?.name))
});


serverHttp.listen(port, host, () => {
    console.log(`Ouvindo: ${host}:${port}`)
})
