import express from "express";
import prisma from "../lib/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/register", async (req, res) => {
  const { username, password } = req.body;

<<<<<<< HEAD
  if (!username || !password) {
    return res.status(400).json({
      error: "Username dan password wajib diisi",
    });
  }

  const hash = await bcrypt.hash(password, 10);

  try {
    await prisma.user.create({
      data: { username, password: hash },
    });

    res.json({ message: "Register berhasil" });
=======
  const hash = await bcrypt.hash(password, 10);

  try {
    const user = await prisma.user.create({
      data: { username, password: hash },
    });

    res.json(user);
>>>>>>> 55e9bd4369a7d24a963611cc35d412e1e0b2c6da
  } catch {
    res.status(400).json({ error: "Username sudah ada" });
  }
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;

<<<<<<< HEAD
  if (!username || !password) {
    return res.status(400).json({
      error: "Username dan password wajib diisi",
    });
  }

=======
>>>>>>> 55e9bd4369a7d24a963611cc35d412e1e0b2c6da
  const user = await prisma.user.findUnique({
    where: { username },
  });

<<<<<<< HEAD
  if (!user) {
    return res.status(404).json({ error: "User gak ada" });
  }

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) {
    return res.status(401).json({ error: "Password salah" });
  }

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    "secretkey"
  );

  res.json({
  message: "Login berhasil",
  data: {
    id: user.id,
    username: user.username,
    role: user.role,
  },
  token,
  });
=======
  if (!user) return res.status(404).json({ error: "User gak ada" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: "Password salah" });

  const token = jwt.sign({ id: user.id }, "secretkey");

  res.json({ token });
>>>>>>> 55e9bd4369a7d24a963611cc35d412e1e0b2c6da
});

export default router;