import express from "express";
import prisma from "../lib/prisma.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// CREATE
router.post("/", authMiddleware, async (req, res) => {
  const { nama, harga } = req.body;

  const roti = await prisma.roti.create({
    data: {
      nama,
      harga,
      userId: req.user.id,
    },
  });

  res.json(roti);
});

// READ
router.get("/", async (req, res) => {
  const data = await prisma.roti.findMany({
    include: {
      user: {
        select: {
          username: true,
        },
      },
    },
  });

  res.json(data);
});

// UPDATE
router.put("/:id", authMiddleware, async (req, res) => {
  const id = parseInt(req.params.id);
  const { nama, harga } = req.body;

  try {
    const roti = await prisma.roti.update({
      where: { id },
      data: { nama, harga },
    });

    res.json(roti);
  } catch {
    res.status(404).json({ error: "Roti tidak ditemukan" });
  }
});

// DELETE
router.delete("/:id", authMiddleware, async (req, res) => {
  const id = parseInt(req.params.id);

  try {
    await prisma.roti.delete({
      where: { id },
    });

    res.json({ message: "Roti dihapus" });
  } catch {
    res.status(404).json({ error: "Roti tidak ditemukan" });
  }
});

export default router;