import { PrismaClient } from '@prisma/client'
import { BusinessSeeder, PaymentGatewaySeeder, UserSeeder } from './seeders';
const prisma = new PrismaClient();

async function main() {
  await PaymentGatewaySeeder(prisma);
  const users = await UserSeeder(prisma);
  await BusinessSeeder(prisma);
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })