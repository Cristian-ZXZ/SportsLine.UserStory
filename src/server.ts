import express from "express";
import productosRoutes from "./routes/productoRoutes";
import clientesRoutes from "./routes/clienteRoutes";
import { swaggerDocs } from "./swagger/swagger";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
const PORT = 3000;

app.use(express.json());

// Rutas principales
app.use("/productos", productosRoutes);
app.use("/clientes", clientesRoutes);

// Swagger
swaggerDocs(app, PORT);

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en el puerto ${PORT}`);
});

app.use(errorHandler);
