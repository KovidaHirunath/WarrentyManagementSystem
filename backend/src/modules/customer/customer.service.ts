import bcrypt from "bcryptjs";
import { prisma } from "../../../lib/prisma";

export type RegisterCustomerInput = {
  username: string; email: string; password: string;
  fullName: string; phone?: string; walletAddress?: string;
};

export async function registerCustomer(input: RegisterCustomerInput) {
  const passwordHash = await bcrypt.hash(input.password, 12);
  return prisma.user.create({
    data: {
      username: input.username,
      email: input.email.toLowerCase(),
      passwordHash,
      role: "CUSTOMER", // set by the server, never from the request
      customer: {
        create: { fullName: input.fullName, phone: input.phone, walletAddress: input.walletAddress },
      },
    },
    select: { id: true, username: true, email: true, role: true, createdAt: true, customer: true },
  });
}