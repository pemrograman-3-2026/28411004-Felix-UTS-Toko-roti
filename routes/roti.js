import express from "express";
import prisma from "../lib/prisma.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// CREATE
router.post("/", authMiddleware, async (req, res) => {
<<<<<<< HEAD
  const { nama, harga, kategoriId } = req.body;

  try {
    const roti = await prisma.roti.create({
      data: {
        nama,
        harga: Number(harga),
        userId: req.user.id,
        kategoriId: kategoriId ? Number(kategoriId) : null,
      },
      include: {
        kategori: true,
        user: {
          select: {
            username: true,
          },
        },
      },
    });

    res.json(roti);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Gagal menambah roti" });
  }
});

// READ ALL
router.get("/", async (req, res) => {
  try {
    const data = await prisma.roti.findMany({
      include: {
        user: {
          select: {
            username: true,
          },
        },
        kategori: true,
      },
    });

    res.json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Gagal mengambil data roti" });
  }
});

// READ ONE
router.get("/:id", async (req, res) => {
  const id = parseInt(req.params.id);

  try {
    const roti = await prisma.roti.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            username: true,
          },
        },
        kategori: true,
      },
    });

    if (!roti) {
      return res.status(404).json({ error: "Roti tidak ditemukan" });
    }

    res.json(roti);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server error" });
  }
=======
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
>>>>>>> 55e9bd4369a7d24a963611cc35d412e1e0b2c6da
});

// UPDATE
router.put("/:id", authMiddleware, async (req, res) => {
  const id = parseInt(req.params.id);
<<<<<<< HEAD
  const { nama, harga, kategoriId } = req.body;
=======
  const { nama, harga } = req.body;
>>>>>>> 55e9bd4369a7d24a963611cc35d412e1e0b2c6da

  try {
    const roti = await prisma.roti.update({
      where: { id },
<<<<<<< HEAD
      data: {
        nama,
        harga: Number(harga),
        kategoriId: kategoriId ? Number(kategoriId) : null,
      },
      include: {
        kategori: true,
      },
    });

    res.json(roti);
  } catch (error) {
    console.log(error);
=======
      data: { nama, harga },
    });

    res.json(roti);
  } catch {
>>>>>>> 55e9bd4369a7d24a963611cc35d412e1e0b2c6da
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
<<<<<<< HEAD
  } catch (error) {
    console.log(error);
=======
  } catch {
>>>>>>> 55e9bd4369a7d24a963611cc35d412e1e0b2c6da
    res.status(404).json({ error: "Roti tidak ditemukan" });
  }
});

export default router;