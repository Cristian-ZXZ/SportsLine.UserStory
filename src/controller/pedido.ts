import { Request, Response } from "express";
import { Pedido, PedidoProducto } from "../models/pedido";
import { Cliente } from "../models/cliente";
import { Producto } from "../models/producto";
import crypto from "crypto";

const AES_KEY = crypto.randomBytes(32);
const AES_IV = crypto.randomBytes(16);

export const PedidosController = {
  /**
   * Registrar un nuevo pedido
   */
  async crear(req: Request, res: Response) {
    const { clienteId, productos } = req.body; // productos = [{ id, cantidad }]

    try {
      // Validar cliente
      const cliente = await Cliente.findByPk(clienteId);
      if (!cliente) {
        return res.status(404).json({ msg: "Cliente no encontrado" });
      }

      let total = 0;

      // Validar stock de cada producto
      for (const item of productos) {
        const producto = await Producto.findByPk(item.id);
        if (!producto) {
          return res
            .status(404)
            .json({ msg: `Producto con id ${item.id} no encontrado` });
        }
        if (producto.stock < item.cantidad) {
          return res.status(400).json({
            msg: `Stock insuficiente para ${producto.nombre}`,
          });
        }
      }

      // Crear pedido inicial
      const pedido = await Pedido.create({ clienteId, total: 0 });

      // Asociar productos y actualizar stock
      for (const item of productos) {
        const producto = await Producto.findByPk(item.id);
        if (!producto) continue;

        const subtotal = Number(producto.precio) * item.cantidad;
        total += subtotal;

        await PedidoProducto.create({
          PedidoId: pedido.id,
          ProductoId: producto.id,
          cantidad: item.cantidad,
          subtotal,
        });

        // Reducir stock
        await producto.update({ stock: producto.stock - item.cantidad });
      }

      await pedido.update({ total });

      // 🔐 Cifrado híbrido (AES)
      const cipher = crypto.createCipheriv("aes-256-cbc", AES_KEY, AES_IV);
      let encrypted = cipher.update(JSON.stringify(pedido), "utf8", "base64");
      encrypted += cipher.final("base64");

      res.status(201).json({
        msg: "Pedido registrado correctamente",
        pedidoCifrado: encrypted,
      });
    } catch (error) {
      console.error("❌ Error al registrar pedido:", error);
      res.status(500).json({ msg: "Error al registrar pedido", error });
    }
  },

  /**
   * Obtener todos los pedidos (filtrar por cliente o producto)
   */
  async obtener(req: Request, res: Response) {
    try {
      const { clienteId, productoId } = req.query;
      const where: any = {};

      if (clienteId) where.clienteId = clienteId;

      const pedidos = await Pedido.findAll({
        where,
        include: [
          {
            model: Cliente,
            attributes: ["id", "nombre", "email", "telefono"],
          },
          {
            model: Producto,
            attributes: ["id", "nombre", "codigo", "precio"],
            through: { attributes: ["cantidad", "subtotal"] },
          },
        ],
      });

      // Si se solicita filtro por producto
      let resultado = pedidos;
      if (productoId) {
        resultado = pedidos.filter((pedido: any) =>
          pedido.Productos?.some(
            (prod: any) => prod.id === Number(productoId)
          )
        );
      }

      res.status(200).json({
        msg: "Pedidos obtenidos correctamente",
        data: resultado,
      });
    } catch (error) {
      console.error("❌ Error al obtener pedidos:", error);
      res.status(500).json({ msg: "Error al obtener pedidos", error });
    }
  },

  /**
   * Obtener un pedido por ID
   */
  async obtenerPorId(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const pedido = await Pedido.findByPk(id, {
        include: [
          {
            model: Cliente,
            attributes: ["id", "nombre", "email"],
          },
          {
            model: Producto,
            attributes: ["id", "nombre", "codigo", "precio"],
            through: { attributes: ["cantidad", "subtotal"] },
          },
        ],
      });

      if (!pedido) {
        return res.status(404).json({ msg: "Pedido no encontrado" });
      }

      res.status(200).json({ msg: "Pedido encontrado", data: pedido });
    } catch (error) {
      console.error("❌ Error al obtener pedido:", error);
      res.status(500).json({ msg: "Error al obtener pedido", error });
    }
  },
};
