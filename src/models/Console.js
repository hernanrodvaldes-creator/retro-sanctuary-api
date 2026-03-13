import mongoose from "mongoose";

const consoleSchema = new mongoose.Schema({
  nombre: String,
  fabricante: String,
  añoLanzamiento: Number,
  isDeleted: {
    type: Boolean,
    default: false
  }
});

export default mongoose.model("Console", consoleSchema);
