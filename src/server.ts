import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { sequelize } from "./config/database";

// Rutas
import productosRoutes from "./routes/productoRoutes";
import clientesRoutes from "./routes/clienteRoutes";
import pedidosRoutes from "./routes/pedidosRoutes";

// Swagger
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

// Inicialización
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Configuración Swagger
const swaggerOptions = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "SportsLine API",
      version: "1.0.0",
      description:
        "API para la gestión de clientes, productos y pedidos del sistema SportsLine.",
    },
    servers: [{ url: `http://localhost:${PORT}` }],
  },
  apis: ["./src/routes/*.ts"], // Documenta todas las rutas automáticamente
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Rutas principales
app.use("/productos", productosRoutes);
app.use("/clientes", clientesRoutes);
app.use("/pedidos", pedidosRoutes);

// Conexión a la base de datos
sequelize
  .authenticate()
  .then(async () => {
    console.log("✅ Conexión exitosa a la base de datos");
    await sequelize.sync({ alter: false }); // sincroniza sin borrar datos
    app.listen(PORT, () =>
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`)
    );
    console.log(`📘 Documentación Swagger: http://localhost:${PORT}/api-docs`);
  })
  .catch((error) => {
    console.error("❌ Error al conectar con la base de datos:", error);
  });

// RUTA BASE
app.get("/", (req, res) => {
  res.json({ msg: "Bienvenido a la API de SportsLine 🏋️‍♂️" });
});
