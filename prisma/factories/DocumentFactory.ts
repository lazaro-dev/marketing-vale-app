import { Document, PrismaClient } from "@prisma/client";

export const DocumentFactory = {

  _build: (attrs?: DocData) => {
    const randomNumber1 = Math.floor(Math.random() * 1000) + 100;
    const randomNumber2 = Math.floor(Math.random() * 1000) + 100;
    return {
      name: attrs?.name ?? 'CPF',
      value: attrs?.value ?? `000.${randomNumber1}.${randomNumber2}-0`
    }
  },

  create: async (prisma: PrismaClient, attrs?: DocData,): Promise<Document> => {
    return await prisma.document.create({
      data: DocumentFactory._build(attrs)
    });
  }
}

type DocData = {
  name?: string;
  value?: string;
}