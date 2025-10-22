import Producto from "../models/producto";

export const productoDAO = {
  async crear(data: any) {
    return await Producto.create(data);
  },

  async obtenerTodos() {
    return await Producto.findAll();
  },

  async obtenerPorId(id: number) {
    return await Producto.findByPk(id);
  },

  async actualizar(id: number, data: any) {
    const producto = await Producto.findByPk(id);
    if (!producto) return null;
    await producto.update(data);
    return producto;
  },

  async eliminar(id: number) {
    const producto = await Producto.findByPk(id);
    if (!producto) return null;
    await producto.destroy();
    return producto;
  },
};
