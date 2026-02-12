import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import accountRoutes from "./src/routes/auth.routes.js";

dotenv.config();

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

app.use("/api/v1", accountRoutes);

export default app;
