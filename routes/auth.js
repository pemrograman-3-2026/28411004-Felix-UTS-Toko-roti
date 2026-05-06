import express from "express";
import prisma from "../lib/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  try {
    const user = await prisma.user.create({
      data: { username, password: hash },
    });

    res.json(user);
  } catch {
    res.status(400).json({ error: "Username sudah ada" });
  }
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await prisma.user.findUnique({
    where: { username },
  });

  if (!user) return res.status(404).json({ error: "User gak ada" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: "Password salah" });

  const token = jwt.sign({ id: user.id }, "secretkey");

  res.json({ token });
});

export default router;