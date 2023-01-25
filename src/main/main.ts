import { io, serverHttp } from "@/main/server";
import { AuthMiddleware } from "@middleware/AuthMiddleware";
import * as dotenv from 'dotenv'
import { ChatService } from "@/services/chat/ChatService";
import { chatServiceFactory } from "./factories/ChatServiceFactory";

dotenv.config()

const envPort: number | null = process.env.PORT ? parseInt(process.env.PORT) : null;
const port: number = envPort || 5000;
const host: string = process.env.HOST || '0.0.0.0';
const authMiddleware: AuthMiddleware = new AuthMiddleware()
const chatService: ChatService = chatServiceFactory();
var users: any[] = [];

io.use(async (socket, next) => {
    if (socket.handshake?.auth?.token) {
        const response = await authMiddleware.handle({
            accessToken: socket.handshake.auth?.token as string
        })

        if (response.statusCode !== 200) {
            next(new Error('Authentication error'));
        }

        Object.assign(socket.data, response.body)
        next();
    } else {
        console.log('Authentication error')
        next(new Error('Authentication error'));
    }
});

io.on('connection', socket => {

    socket.on("connected", async () => {
        users[socket.data.authUserId] = socket.id;
    });
    
    socket.on("chats", async () => {
        const chats = await chatService.chats({ userId: socket.data.authUserId })
        io.to(users[socket.data.authUserId]).emit("chats", socket.id, chats)
    });

    socket.on("chat_messages", async (chatId) => {
        const messages = await chatService.chatMessages({ chatId: chatId });
        io.to(users[socket.data.authUserId]).emit("chat_messages", socket.id, messages)
    });

    socket.on("send_message", async (data) => {
        try {
            const reponseMsg = await chatService.storeMessage({ ...data, fromUserId: socket.data.authUserId })
            socket.to(users[data.toUserId]).emit("message_received", reponseMsg)
        } catch (error) {
            console.log('error ', error)
            new Error('Internal Server Error')
        }
    })
});


serverHttp.listen(port, host, () => {
    console.log(`Ouvindo: ${host}:${port}`)
})
