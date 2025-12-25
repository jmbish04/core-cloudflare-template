import { PrismaClient } from '../generated/prisma'
import { PrismaD1 } from '@prisma/adapter-d1'

export const createPrisma = (d1: D1Database) => {
  const adapter = new PrismaD1(d1)
  return new PrismaClient({ adapter } as any)
}