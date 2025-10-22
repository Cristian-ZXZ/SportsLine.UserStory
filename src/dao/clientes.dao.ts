import Cliente from "../models/cliente";

export const clienteDAO = {
  async crear(data: any) {
    return await Cliente.create(data);
  },

  async obtenerTodos() {
    return await Cliente.findAll();
  },

  async obtenerPorId(id: number) {
    return await Cliente.findByPk(id);
  },

  async actualizar(id: number, data: any) {
    const cliente = await Cliente.findByPk(id);
    if (!cliente) return null;
    await cliente.update(data);
    return cliente;
  },

  async eliminar(id: number) {
    const cliente = await Cliente.findByPk(id);
    if (!cliente) return null;
    await cliente.destroy();
    return cliente;
  },
};
