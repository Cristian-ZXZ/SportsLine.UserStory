import { Request, Response } from "express";
import { Producto } from "../models/producto";

export const ProductosController = {
  async obtenerTodos(req: Request, res: Response): Promise<void> {
    try {
      const productos = await Producto.findAll();
      res.status(200).json(productos);
    } catch (error) {
      console.error(" Error al obtener productos:", error);
      res.status(500).json({ msg: "Error al obtener productos" });
    }
  },

  async obtenerPorId(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const producto = await Producto.findByPk(id);

      if (!producto) {
        res.status(404).json({ msg: "Producto no encontrado" });
        return;
      }

      res.status(200).json(producto);
    } catch (error) {
      console.error(" Error al obtener producto:", error);
      res.status(500).json({ msg: "Error al obtener producto" });
    }
  },

  async crear(req: Request, res: Response): Promise<void> {
    try {
      const { nombre, codigo, precio, stock } = req.body;

      if (!nombre || !codigo || !precio) {
        res.status(400).json({ msg: "Faltan campos obligatorios" });
        return;
      }

      const existente = await Producto.findOne({ where: { codigo } });
      if (existente) {
        res.status(400).json({ msg: "Ya existe un producto con ese código" });
        return;
      }

      const nuevo = await Producto.create({ nombre, codigo, precio, stock });
      res.status(201).json({
        msg: "Producto creado correctamente",
        producto: nuevo,
      });
    } catch (error) {
      console.error(" Error al crear producto:", error);
      res.status(500).json({ msg: "Error al crear producto" });
    }
  },

  async actualizar(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const producto = await Producto.findByPk(id);

      if (!producto) {
        res.status(404).json({ msg: "Producto no encontrado" });
        return;
      }

      await producto.update(req.body);
      res.status(200).json({
        msg: "Producto actualizado correctamente",
        producto,
      });
    } catch (error) {
      console.error(" Error al actualizar producto:", error);
      res.status(500).json({ msg: "Error al actualizar producto" });
    }
  },

  async eliminar(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const producto = await Producto.findByPk(id);

      if (!producto) {
        res.status(404).json({ msg: "Producto no encontrado" });
        return;
      }

      await producto.destroy();
      res.status(200).json({ msg: "Producto eliminado correctamente" });
    } catch (error) {
      console.error(" Error al eliminar producto:", error);
      res.status(500).json({ msg: "Error al eliminar producto" });
    }
  },
};
