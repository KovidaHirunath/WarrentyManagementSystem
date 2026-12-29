import { Router } from "express";
import { Prisma } from "../../../generated/prisma/client";
import { registerCustomer } from "./customer.service";

export const customerRouter = Router();
const isText = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;

customerRouter.post("/register", async (req, res) => {
  const { username, email, password, fullName, phone, walletAddress } = req.body ?? {};
  if (!isText(username) || !isText(email) || !isText(password) || !isText(fullName))
    return res.status(400).json({ error: "username, email, password and fullName are required" });
  if (password.length < 8)
    return res.status(400).json({ error: "Password must be at least 8 characters" });

  try {
    const user = await registerCustomer({
      username: username.trim(), email: email.trim(), password, fullName: fullName.trim(),
      phone: isText(phone) ? phone.trim() : undefined,
      walletAddress: isText(walletAddress) ? walletAddress.trim() : undefined,
    });
    return res.status(201).json(user);
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002")
      return res.status(409).json({ error: "Username or email is already taken" });
    throw err;
  }
});