import { Router } from "express";
import { PedidosController } from "../controller/pedido";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Pedidos
 *   description: Endpoints de gestión de pedidos
 */

/**
 * @swagger
 * /pedidos:
 *   post:
 *     summary: Registrar un nuevo pedido
 *     tags: [Pedidos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [clienteId, productos]
 *             properties:
 *               clienteId:
 *                 type: integer
 *                 example: 1
 *               productos:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                       example: 2
 *                     cantidad:
 *                       type: integer
 *                       example: 3
 *     responses:
 *       201:
 *         description: Pedido registrado correctamente.
 */
router.post("/", PedidosController.crear);

/**
 * @swagger
 * /pedidos:
 *   get:
 *     summary: Consultar pedidos (por cliente o producto)
 *     tags: [Pedidos]
 *     parameters:
 *       - in: query
 *         name: clienteId
 *         schema:
 *           type: integer
 *         description: ID del cliente
 *       - in: query
 *         name: productoId
 *         schema:
 *           type: integer
 *         description: ID del producto
 *     responses:
 *       200:
 *         description: Lista de pedidos obtenida correctamente.
 */
router.get("/", PedidosController.obtener);

export default router;
