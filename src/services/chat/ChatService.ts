import { BadRequestError, NotFoundError } from "@/errors";
import { StorageService } from "@external/storage/StorageService";
import { Chat, PrismaClient } from "@prisma/client";
import { Either, left, right } from "@shared/index";

export class ChatService {
    constructor(private readonly prisma: PrismaClient, private readonly storageS3: StorageService) { }

    async chats({ userId }: ParamUserID): Promise<Chat[]> {
        const chats: Chat[] = await this.prisma.chat.findMany({
            include: {
                userOne: true,
                userTwo: true,
            },
            where: {
                OR: [
                    {
                        userOneId: userId,
                    },
                    {
                        userTwoId: userId
                    }
                ]
            }
        })

        return chats;
    }

    async chatMessages({ chatId }: ParamChatID): Promise<Chat> {
        const chat = await this.prisma.chat.findFirst({
            include: {
                chatMessage: {
                    include: {
                        chatMessageFile: true
                    }
                },
            },
            where: {
                id: chatId
            }
        })

        return this.formatedChatMessages(chat);
    }

    async storeMessage(request: RequestSendMessage): Promise<any> {
        let chat: any | null = await this.prisma.chat.findFirst({
            where: {
                OR: [
                    {
                        AND: [
                            {
                                userOneId: request.fromUserId,
                                userTwoId: request.toUserId
                            }
                        ],
                    },
                    {
                        AND: [
                            {
                                userOneId: request.toUserId,
                                userTwoId: request.fromUserId
                            }
                        ],
                    },
                ]
            },
        })

        const transactionChat = await this.prisma.$transaction(async (tx) => {
            if (!chat) {
                chat = await tx.chat.create({
                    data: {
                        userOneId: request.toUserId,
                        userTwoId: request.fromUserId
                    }
                })
            }

            let chatMessageFileId: string | null = null;
            let chatMessageFile = null
            if (request?.file) {

                const { location, key } = await this.storageS3.putObject({
                    file: request.file.data
                })

                chatMessageFile = await tx.chatMessageFile.create({
                    data: {
                        path: key,
                        extension: '',
                        type: request?.file.type
                    }
                })

                chatMessageFileId = chatMessageFile.id
            }

            const chatMessage = await tx.chatMessage.create({
                data: {
                    msg: request.message,
                    userId: request.fromUserId,
                    chatId: chat.id,
                    chatMessageFileId: chatMessageFileId
                }
            })

            chat.chatMessage = [
                {
                    ...chatMessage,
                    chatMessageFile: chatMessageFile
                }
            ]
            return chat;
        })

        return right(this.formatedChatMessages(transactionChat));
    }

    private formatedChatMessages(chat: any): Chat {
        const chatMessage: any = chat.chatMessage || [];
        for (let i = 0; i < chatMessage.length; i++) {
            if (chat.chatMessage?.[i]?.chatMessageFile) {
                chat.chatMessage[i].chatMessageFile = {
                    ...chatMessage[i].chatMessageFile,
                    path_storage: this.storageS3.getObject(chatMessage[i].chatMessageFile.path)
                }
            }
        }

        return chat as Chat
    }

}

type RequestSendMessage = {
    fromUserId: string,
    toUserId: string,
    message: string,
    file?: {
        data: any,
        type: string,
    }
}

type ParamUserID = {
    userId: string;
}

type ParamChatID = {
    chatId: string;
}