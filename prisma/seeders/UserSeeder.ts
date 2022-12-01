import { PrismaClient } from "@prisma/client";
import { hash } from "bcrypt";

export const UserSeeder = async (prisma: PrismaClient) => {
  await prisma.user.upsert({
    where: { email: 'admin@admin.com' },
    update: {},
    create: {
      email: 'admin@admin.com',
      name: 'admin',
      username: 'admin',
      password: await hash('123', 8),
      is_active: true,
    },
  })
}