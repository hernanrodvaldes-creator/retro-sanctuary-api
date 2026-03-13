import express from "express";
import {
  getConsoles,
  createConsole,
  updateConsole,
  deleteConsole
} from "../controllers/console.controller.js";

import { verificarToken } from "../middlewares/auth.middleware.js";
import { soloAdmin } from "../middlewares/role.middleware.js";

const router = express.Router();

router.get("/", getConsoles);

router.post("/", verificarToken, soloAdmin, createConsole);

router.put("/:id", verificarToken, soloAdmin, updateConsole);

router.delete("/:id", verificarToken, soloAdmin, deleteConsole);

export default router;
