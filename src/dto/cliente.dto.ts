import { body } from "express-validator";

export const clienteDTO = [
  body("nombre").notEmpty().withMessage("El nombre es obligatorio"),
  body("email").optional().isEmail().withMessage("Correo inválido"),
  body("telefono")
    .optional()
    .isString()
    .withMessage("El teléfono debe ser texto válido"),
];
