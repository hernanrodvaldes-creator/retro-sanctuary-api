import express from "express";
import dotenv from "dotenv";
import app from "./app.js";
import conectarDB from "./src/config/dataBase.js";

dotenv.config();

conectarDB();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor corriendo en puerto", PORT);
});

export default app;
