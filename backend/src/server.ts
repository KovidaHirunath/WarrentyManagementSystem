import "dotenv/config";
import express from "express";
import cors from "cors";
import { prisma } from "../lib/prisma";
import { customerRouter } from "./modules/customer/customer.routes";

const app = express();
app.use(cors());
app.use(express.json());

 app.use("/api/customers", customerRouter);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/users", async (_req, res) => {
  res.json(await prisma.user.findMany({ select: { id: true, username: true, email: true, role: true, createdAt: true } }));
});

const port = Number(process.env.PORT) || 4000;
app.listen(port, () => console.log(`Backend: http://localhost:${port}`));