import express from "express";
<<<<<<< HEAD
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

=======
import prisma from "./lib/prisma.js";
import authRoutes from "./routes/auth.js";
import rotiRoutes from "./routes/roti.js";

const app = express();
>>>>>>> 55e9bd4369a7d24a963611cc35d412e1e0b2c6da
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

<<<<<<< HEAD
app.use("/user", authRoutes);
app.use("/roti", rotiRoutes);
app.use("/kategori", kategoriRoutes);
=======
app.use("/auth", authRoutes);
app.use("/roti", rotiRoutes);
>>>>>>> 55e9bd4369a7d24a963611cc35d412e1e0b2c6da

app.get("/", (req, res) => {
  res.send("API Toko Roti jalan");
});

<<<<<<< HEAD
app.listen(3100, () => {
  console.log("Server jalan di http://localhost:3100");
=======
app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
>>>>>>> 55e9bd4369a7d24a963611cc35d412e1e0b2c6da
});