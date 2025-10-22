import { Router } from "express";
import { ClientesController } from "../controller/cliente";
import { clienteDTO } from "../dto/cliente.dto";
import { validarCampos } from "../middleware/validacionMiddleware";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Clientes
 *   description: Endpoints de gestión de clientes
 */

/**
 * @swagger
 * /clientes:
 *   get:
 *     summary: Obtener todos los clientes
 *     tags: [Clientes]
 *     responses:
 *       200:
 *         description: Lista de clientes obtenida correctamente.
 *       500:
 *         description: Error interno del servidor.
 */
router.get("/", ClientesController.obtenerTodos);

/**
 * @swagger
 * /clientes/{id}:
 *   get:
 *     summary: Obtener un cliente por su ID
 *     tags: [Clientes]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del cliente a consultar
 *     responses:
 *       200:
 *         description: Cliente obtenido correctamente.
 *       404:
 *         description: Cliente no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.get("/:id", ClientesController.obtenerPorId);

/**
 * @swagger
 * /clientes:
 *   post:
 *     summary: Crear un nuevo cliente
 *     tags: [Clientes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: "Carlos Pérez"
 *               email:
 *                 type: string
 *                 example: "carlos@example.com"
 *               telefono:
 *                 type: string
 *                 example: "3104567890"
 *     responses:
 *       201:
 *         description: Cliente creado correctamente.
 *       400:
 *         description: Datos inválidos.
 *       500:
 *         description: Error interno del servidor.
 */
router.post("/", clienteDTO, validarCampos, ClientesController.crear);

/**
 * @swagger
 * /clientes/{id}:
 *   put:
 *     summary: Actualizar un cliente existente
 *     tags: [Clientes]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del cliente a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: "Ana Ramírez"
 *               email:
 *                 type: string
 *                 example: "ana@example.com"
 *               telefono:
 *                 type: string
 *                 example: "3159876543"
 *     responses:
 *       200:
 *         description: Cliente actualizado correctamente.
 *       404:
 *         description: Cliente no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.put("/:id", clienteDTO, validarCampos, ClientesController.actualizar);

/**
 * @swagger
 * /clientes/{id}:
 *   delete:
 *     summary: Eliminar un cliente
 *     tags: [Clientes]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del cliente a eliminar
 *     responses:
 *       200:
 *         description: Cliente eliminado correctamente.
 *       404:
 *         description: Cliente no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.delete("/:id", ClientesController.eliminar);

export default router;
