export const soloAdmin = (req, res, next) => {

  if (req.user.role !== "admin") {
    return res.status(403).json({ msg: "Solo administradores" });
  }

  next();
};
