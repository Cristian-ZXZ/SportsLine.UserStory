import swaggerJsDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { Express } from "express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API - Gestión de Productos y Clientes",
      version: "1.0.0",
      description:
        "Documentación de la API que permite gestionar productos y clientes. Incluye validaciones, DTOs y respuestas estandarizadas.",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Servidor local de desarrollo",
      },
    ],
  },
  apis: ["./src/routes/*.ts"], // rutas donde buscar anotaciones Swagger
};

const swaggerSpec = swaggerJsDoc(options);

export const swaggerDocs = (app: Express, port: number) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log(`📘 Swagger disponible en: http://localhost:${port}/api-docs`);
};
