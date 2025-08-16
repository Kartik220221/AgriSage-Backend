import { PrismaClient } from "../../node_modules/.prisma/client/index";
const globalPrisma = globalThis;
export const prisma = globalPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV != "production")
    globalPrisma.prisma = prisma;
//# sourceMappingURL=db.js.map