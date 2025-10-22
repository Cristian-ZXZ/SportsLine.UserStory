import { Router } from "express";
import { ProductosController } from "../controller/productos";
import { productoDTO } from "../dto/producto.dto";
import { validarCampos } from "../middleware/validacionMiddleware";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Productos
 *   description: Endpoints de gestión de productos
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Producto:
 *       type: object
 *       required:
 *         - nombre
 *         - codigo
 *         - precio
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         nombre:
 *           type: string
 *           example: "Balón de fútbol"
 *         codigo:
 *           type: string
 *           example: "BALON100"
 *         precio:
 *           type: number
 *           example: 49.99
 *         stock:
 *           type: integer
 *           example: 20
 */

/**
 * @swagger
 * /productos:
 *   get:
 *     summary: Obtener todos los productos
 *     tags: [Productos]
 *     responses:
 *       200:
 *         description: Lista de productos obtenida correctamente.
 *       500:
 *         description: Error interno del servidor.
 */
router.get("/", ProductosController.obtenerTodos);

/**
 * @swagger
 * /productos/{id}:
 *   get:
 *     summary: Obtener un producto por su ID
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del producto
 *     responses:
 *       200:
 *         description: Producto encontrado.
 *       404:
 *         description: Producto no encontrado.
 */
router.get("/:id", ProductosController.obtenerPorId);

/**
 * @swagger
 * /productos:
 *   post:
 *     summary: Crear un nuevo producto
 *     tags: [Productos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - codigo
 *               - precio
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: "Camiseta deportiva"
 *               codigo:
 *                 type: string
 *                 example: "CAMI200"
 *               precio:
 *                 type: number
 *                 example: 29.99
 *               stock:
 *                 type: integer
 *                 example: 50
 *     responses:
 *       201:
 *         description: Producto creado correctamente.
 *       400:
 *         description: Datos inválidos o código duplicado.
 *       500:
 *         description: Error interno del servidor.
 */
router.post("/", productoDTO, validarCampos, ProductosController.crear);

/**
 * @swagger
 * /productos/{id}:
 *   put:
 *     summary: Actualizar un producto existente
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del producto
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: "Zapatos de entrenamiento"
 *               codigo:
 *                 type: string
 *                 example: "ZAPA300"
 *               precio:
 *                 type: number
 *                 example: 79.99
 *               stock:
 *                 type: integer
 *                 example: 15
 *     responses:
 *       200:
 *         description: Producto actualizado correctamente.
 *       404:
 *         description: Producto no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.put("/:id", productoDTO, validarCampos, ProductosController.actualizar);

/**
 * @swagger
 * /productos/{id}:
 *   delete:
 *     summary: Eliminar un producto
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del producto
 *     responses:
 *       200:
 *         description: Producto eliminado correctamente.
 *       404:
 *         description: Producto no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.delete("/:id", ProductosController.eliminar);

export default router;
