import express from "express";
import prisma from "./lib/prisma.js";
import authRoutes from "./routes/auth.js";
import rotiRoutes from "./routes/roti.js";

const app = express();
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

app.use("/auth", authRoutes);
app.use("/roti", rotiRoutes);

app.get("/", (req, res) => {
  res.send("API Toko Roti jalan");
});

app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
});