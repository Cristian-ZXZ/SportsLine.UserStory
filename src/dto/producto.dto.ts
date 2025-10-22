import { body } from "express-validator";

export const productoDTO = [
  body("nombre").notEmpty().withMessage("El nombre es obligatorio"),
  body("codigo").notEmpty().withMessage("El código es obligatorio"),
  body("precio")
    .isDecimal({ decimal_digits: "0,2" })
    .withMessage("El precio debe ser un número decimal válido"),
  body("stock")
    .isInt({ min: 0 })
    .withMessage("El stock debe ser un número entero positivo"),
];
