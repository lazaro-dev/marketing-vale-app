import { PrismaClient, Business } from "@prisma/client";
import { DocumentFactory } from "./DocumentFactory";
import { UserFactory } from "./UserFactory";

export const BusinessFactory = {

    _build: async (prisma: PrismaClient, attrs?: BusinessData) => {
        const randomNumber1 = Math.floor(Math.random() * 1000) + 100;
        return {
            name: attrs?.name ?? `empresa${randomNumber1}`,
            email: attrs?.email ?? `empresa${randomNumber1}@teste.com`,
            logo: attrs?.logo ?? null,
            isActive: attrs?.isActive ?? true,
            openedAt: attrs?.openedAt ?? null,
            documentId: (await DocumentFactory.create(prisma, { name: 'CNPJ' })).id,
            userId: (await UserFactory.create(prisma)).id
        }
    },

    create: async (prisma: PrismaClient, attrs?: BusinessData): Promise<Business> => {
        return await prisma.business.create({
            data: await BusinessFactory._build(prisma, attrs)
        });
    }
}

type BusinessData = {
    name?: string
    email?: string
    logo?: string
    isActive?: boolean
    openedAt?: string
}