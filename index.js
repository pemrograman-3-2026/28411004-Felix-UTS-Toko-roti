import express from "express";
import cors from "cors";
import prisma from "./lib/prisma.js";
import authRoutes from "./routes/auth.js";
import rotiRoutes from "./routes/roti.js";
import kategoriRoutes from "./routes/kategori.js";

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

app.use(express.json());

async function testDB() {
  try {
    const users = await prisma.user.findMany();
    console.log("Database terhubung!, data user:", users);
  } catch (err) {
    console.error("DB ERROR:", err);
  }
}

testDB();

app.use("/user", authRoutes);
app.use("/roti", rotiRoutes);
app.use("/kategori", kategoriRoutes);

app.get("/", (req, res) => {
  res.send("API Toko Roti jalan");
});

app.listen(3100, () => {
  console.log("Server jalan di http://localhost:3100");
});