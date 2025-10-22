
export const buscarClientePorCedula = async () => {
  try {
    const { cedula } = req.body;
    const cliente = await Cliente.findOne({ where: { cedula } });
    if (!cliente) return res.status(404).json({ msg: "Cliente no encontrado" });
    res.json(cliente);
  } catch (error) {
    res.status(500).json({ msg: "Error al buscar cliente", error });
  }
};