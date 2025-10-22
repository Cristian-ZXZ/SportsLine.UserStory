import { Request, Response } from "express";
import { Cliente } from "../models/cliente";

export const ClientesController = {
  async obtenerTodos(req: Request, res: Response) {
    try {
      const clientes = await Cliente.findAll({ order: [["id", "ASC"]] });

      if (!clientes.length) {
        return res.status(200).json({ msg: "No hay clientes registrados aún.", data: [] });
      }

      res.status(200).json({
        msg: "Lista de clientes obtenida correctamente",
        total: clientes.length,
        data: clientes,
      });
    } catch (error: any) {
      console.error("Error al obtener clientes:", error.message);
      res.status(500).json({ msg: "Error al obtener clientes", error: error.message });
    }
  },

  async obtenerPorId(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const cliente = await Cliente.findByPk(id);

      if (!cliente) {
        return res.status(404).json({ msg: "Cliente no encontrado" });
      }

      res.status(200).json({
        msg: "Cliente obtenido correctamente",
        data: cliente,
      });
    } catch (error: any) {
      console.error("Error al obtener cliente:", error.message);
      res.status(500).json({ msg: "Error al obtener cliente", error: error.message });
    }
  },

  async crear(req: Request, res: Response) {
    try {
      const { nombre, email, telefono } = req.body;

      if (!nombre || nombre.trim() === "") {
        return res.status(400).json({ msg: "El nombre es obligatorio" });
      }

      const nuevo = await Cliente.create({ nombre, email, telefono });

      res.status(201).json({
        msg: "Cliente creado correctamente",
        data: nuevo,
      });
    } catch (error: any) {
      console.error("Error al crear cliente:", error.message);
      res.status(500).json({ msg: "Error al crear cliente", error: error.message });
    }
  },

  async actualizar(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const cliente = await Cliente.findByPk(id);

      if (!cliente) {
        return res.status(404).json({ msg: "Cliente no encontrado" });
      }

      await cliente.update(req.body);

      res.status(200).json({
        msg: "Cliente actualizado correctamente",
        data: cliente,
      });
    } catch (error: any) {
      console.error("Error al actualizar cliente:", error.message);
      res.status(500).json({ msg: "Error al actualizar cliente", error: error.message });
    }
  },

  async eliminar(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const cliente = await Cliente.findByPk(id);

      if (!cliente) {
        return res.status(404).json({ msg: "Cliente no encontrado" });
      }

      await cliente.destroy();

      res.status(200).json({
        msg: "Cliente eliminado correctamente",
      });
    } catch (error: any) {
      console.error("Error al eliminar cliente:", error.message);
      res.status(500).json({ msg: "Error al eliminar cliente", error: error.message });
    }
  },
};
