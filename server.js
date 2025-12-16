import express from "express";
import dotenv from "dotenv"
import ratelimiter from "./middleware/rateLimiter.js";
import transactionRouter from "./routes/transactionRoutes.js"
import { initDB } from "./config/db.js";
import cors from "cors"
import job from "./config/cron.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: ["http://localhost:8081", ""], // React Native/Expo dev servers
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

if(process.env.NODE_ENV === "production") job.start()

app.use(ratelimiter)
app.use(express.json());
const PORT = process.env.PORT;

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
})
app.use("/api/transactions", transactionRouter)


initDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server is running on PORT:", PORT);
  });
})