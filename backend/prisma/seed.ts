import { prisma } from "../lib/prisma";
import bcrypt from "bcryptjs";

// Test customer: creates a User row and its linked Customer row together.
// Login: username "testcustomer", password "password123" (development only).
await prisma.user.upsert({
  where: { email: "customer@example.com" },
  update: {},
  create: {
    username: "testcustomer",
    email: "customer@example.com",
    passwordHash: await bcrypt.hash("password123", 12),
    role: "CUSTOMER",
    customer: {
      create: {
        fullName: "Test Customer",
        phone: "0771234567",
      },
    },
  },
});

await prisma.$disconnect();
