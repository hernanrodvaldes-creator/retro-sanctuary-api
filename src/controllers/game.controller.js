import Game from "../models/Game.js";

export const getGames = async (req, res) => {

  const games = await Game.find()
    .populate("consola", "nombre")
    .populate("usuario", "nombre");

  res.json(games);
};


export const createGame = async (req, res) => {

  const game = await Game.create({
    ...req.body,
    usuario: req.user.id
  });

  res.json(game);
};


export const updateGame = async (req, res) => {

  const game = await Game.findById(req.params.id);

  if (!game) {
    return res.status(404).json({ msg: "Juego no encontrado" });
  }

  if (req.user.role !== "admin" && game.usuario.toString() !== req.user.id) {
    return res.status(403).json({ msg: "No tienes permiso para editar este juego" });
  }

  const updatedGame = await Game.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updatedGame);
};


export const deleteGame = async (req, res) => {

  const game = await Game.findById(req.params.id);

  if (!game) {
    return res.status(404).json({ msg: "Juego no encontrado" });
  }

  if (req.user.role !== "admin" && game.usuario.toString() !== req.user.id) {
    return res.status(403).json({ msg: "No tienes permiso para borrar este juego" });
  }

  await Game.findByIdAndDelete(req.params.id);

  res.json({ msg: "Juego eliminado correctamente" });
};
