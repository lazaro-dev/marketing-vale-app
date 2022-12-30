import { PrismaClient } from "@prisma/client";
import { UserFactory } from "../factories";


export const UserSeeder = async (prisma: PrismaClient) => {

  await UserFactory.create(prisma, {
    email: 'admin@admin.com',
    username: 'admin',
    isActive: true,
    firstName: 'admin',
    lastName: '',
  });

  UserFactory.create(prisma)
  UserFactory.create(prisma)
  UserFactory.create(prisma)
}