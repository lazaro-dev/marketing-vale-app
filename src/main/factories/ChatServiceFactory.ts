import { PrismaClientService } from "@/external/database/prismaClient";
import { ChatService } from "@/services/chat/ChatService";
import { StorageS3 } from "@external/storage/StorageS3";
import { StorageService } from "@external/storage/StorageService";

export const chatServiceFactory = (): ChatService => {
    const storageS3: StorageService = new StorageS3();
    const authService = new ChatService(PrismaClientService, storageS3);

    return authService;
}