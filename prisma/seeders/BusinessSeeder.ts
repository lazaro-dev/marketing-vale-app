import { PrismaClient } from "@prisma/client";
import { BusinessFactory } from "../factories";

export const BusinessSeeder = async (prisma: PrismaClient) => {

  for (let index = 0; index < 5; index++) BusinessFactory.create(prisma);

}