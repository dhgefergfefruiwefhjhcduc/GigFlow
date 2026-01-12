import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import gigsRoutes from "./routes/gigs.js";
import bidsRoutes from "./routes/bids.js";

dotenv.config();
const app = express();

const allowedOrigins = [
  (process.env.CLIENT_URL || "http://localhost:5173").replace(/\/$/, ""),
  "http://localhost:3000",
  "https://gig-flow-frontend-phi.vercel.app"
];

app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin like mobile apps or curl
      if (!origin) return callback(null, true);
      const normalized = origin.replace(/\/$/, "");
      if (allowedOrigins.indexOf(normalized) !== -1) return callback(null, true);
      return callback(new Error("CORS origin not allowed"), false);
    },
    credentials: true
  })
);


app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/gigs", gigsRoutes);
app.use("/api/bids", bidsRoutes);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on ${PORT}`));
});
