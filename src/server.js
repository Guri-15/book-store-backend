import express from "express";
import cors from "cors";
import connectDB from "./database/db.js";
import userRoutes from "./routes/userRoutes.js";
import authRouter from "./routes/auth.js";
import bookRoutes from "./routes/bookRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import router from "./routes/index.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// ✅ Connect Database (from db.js)
connectDB();

// ✅ Use Routes
app.use("/api",router);
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
