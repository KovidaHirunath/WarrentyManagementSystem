import { prisma } from "../lib/prisma";

await prisma.user.upsert({
  where: { email: "test@example.com" },
  update: {},
  create: { email: "test@example.com", name: "Test User" },
});

await prisma.$disconnect();