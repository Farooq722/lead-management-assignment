import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { router } from "./routes";
import { connectDB } from "./dbConnection/connectDB";

dotenv.config();

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(cors({
  origin: process.env.FRONTEND_URL, //|| "http://localhost:5173"  
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

const PORT = process.env.PORT || 8000;

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.use("/api/v1", router);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});

