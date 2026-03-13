import express from "express";
import cors from "cors";

import authRoutes from "./src/routes/auth.routes.js";
import consoleRoutes from "./src/routes/console.routes.js";
import gameRoutes from "./src/routes/game.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/consoles", consoleRoutes);
app.use("/api/games", gameRoutes);

export default app;
