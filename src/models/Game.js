import mongoose from "mongoose";

const gameSchema = new mongoose.Schema({
  titulo: String,
  genero: String,
  precioEstimado: Number,

  consola: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Console"
  },

  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
});

export default mongoose.model("Game", gameSchema);
