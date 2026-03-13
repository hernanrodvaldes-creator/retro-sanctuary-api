import express from "express";
import {
  getGames,
  createGame,
  updateGame,
  deleteGame
} from "../controllers/game.controller.js";

import { verificarToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", getGames);

router.post("/", verificarToken, createGame);

router.put("/:id", verificarToken, updateGame);

router.delete("/:id", verificarToken, deleteGame);

export default router;
