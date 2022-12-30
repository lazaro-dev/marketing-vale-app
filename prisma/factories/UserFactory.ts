import { User, PrismaClient } from "@prisma/client";
import { hash } from "bcrypt";
import { PaymentGatewayDataSeeder } from "../seeders";
import { DocumentFactory } from "./DocumentFactory";

export const UserFactory = {

    _build: async (prisma: PrismaClient, attrs?: UserData) => {
        const randomNumber1 = Math.floor(Math.random() * 1000) + 100;
        return {
            email: attrs?.email ?? `fulano${randomNumber1}@teste.com`,
            username: attrs?.username ?? `fulano${randomNumber1}`,
            isActive: attrs?.isActive ?? true,
            firstName: attrs?.firstName ?? `Fulano${randomNumber1}`,
            lastName: attrs?.lastName ?? `Beltrano${randomNumber1}`,
            password: await hash(attrs?.password ?? '123', 8),
            documentId: (await DocumentFactory.create(prisma)).id,
            paymentGatewayDataId: (await PaymentGatewayDataSeeder(prisma)).id

        }
    },

    create: async (prisma: PrismaClient, attrs?: UserData): Promise<User> => {
        return await prisma.user.create({
            data: await UserFactory._build(prisma, attrs)
        });
    }
}

type UserData = {
    email?: string
    username?: string
    isActive?: boolean
    firstName?: string
    lastName?: string
    password?: string
}