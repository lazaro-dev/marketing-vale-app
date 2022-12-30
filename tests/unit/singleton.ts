// import { PrismaClientService } from '@/external/database/prismaClient'
import { PrismaClient } from '@prisma/client'
import { beforeEach, vi } from 'vitest'
import { mockDeep, mockReset, DeepMockProxy } from 'vitest-mock-extended'

import prisma from './client'
// PrismaClientService
// vi.mock("../src/external/database/prisma-client", () => mockDeep<PrismaClient>());
vi.mock("./client", () => mockDeep<PrismaClient>());


beforeEach(() => {
  mockReset(prismaMock)
})

export const prismaMock = prisma as unknown as DeepMockProxy<PrismaClient>