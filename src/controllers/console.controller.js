import Console from "../models/Console.js";

export const getConsoles = async (req, res) => {

  const consoles = await Console.find({ isDeleted: false });

  res.json(consoles);
};

export const createConsole = async (req, res) => {

  const console = await Console.create(req.body);

  res.json(console);
};

export const updateConsole = async (req, res) => {

  const console = await Console.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(console);
};

export const deleteConsole = async (req, res) => {

  await Console.findByIdAndUpdate(
    req.params.id,
    { isDeleted: true }
  );

  res.json({ msg: "Consola eliminada (soft delete)" });
};
