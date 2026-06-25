import express from "express";
import prisma from "../lib/prisma.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// CREATE
router.post("/", authMiddleware, async (req, res) => {
  const { nama } = req.body;

  try {
    const kategori = await prisma.kategori.create({
      data: {
        nama,
      },
    });

    res.json(kategori);
  } catch (error) {
    res.status(500).json({ error: "Gagal membuat kategori" });
  }
});

// READ
router.get("/", async (req, res) => {
  const data = await prisma.kategori.findMany();

  res.json(data);
});

// UPDATE
router.put("/:id", authMiddleware, async (req, res) => {
  const id = parseInt(req.params.id);
  const { nama } = req.body;

  try {
    const kategori = await prisma.kategori.update({
      where: { id },
      data: { nama },
    });

    res.json(kategori);
  } catch {
    res.status(404).json({ error: "Kategori tidak ditemukan" });
  }
});

// DELETE
router.delete("/:id", authMiddleware, async (req, res) => {
  const id = parseInt(req.params.id);

  try {
    await prisma.kategori.delete({
      where: { id },
    });

    res.json({ message: "Kategori dihapus" });
  } catch {
    res.status(404).json({ error: "Kategori tidak ditemukan" });
  }
});

export default router;