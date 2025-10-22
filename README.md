Perfecto 🔥 Cristian — aquí tienes el **README.md final**, totalmente profesional y adaptado a tu proyecto **SportsLine**, siguiendo buenas prácticas de documentación para proyectos Node.js + TypeScript + Sequelize + Swagger + Docker.

Incluye:

* Introducción
* Requisitos
* Instalación paso a paso
* Configuración
* Estructura del proyecto
* Ejecución (local y Docker)
* API endpoints
* Cifrado híbrido
* Swagger Docs
* Seeder y base de datos
* Créditos

---

## 🧾 **README.md**

```markdown
# 🏋️‍♂️ SportsLine - Sistema de Gestión de Ventas y Stock

Sistema backend desarrollado en **Node.js**, **TypeScript**, **Express**, **Sequelize** y **PostgreSQL**, diseñado para gestionar **clientes**, **productos** y **pedidos** con **validaciones de stock**, **autenticación de usuarios**, **cifrado híbrido (AES + RSA)** y **documentación interactiva con Swagger**.

---

## 📌 **Objetivo**

El sistema busca facilitar la trazabilidad de las ventas y el control de inventarios mediante una API REST estructurada y segura.  
Incluye autenticación JWT, roles de usuario, validación de datos, gestión de relaciones y cifrado de datos sensibles.

---

## ⚙️ **Tecnologías principales**

| Tecnología | Uso |
|-------------|-----|
| **Node.js + Express** | Servidor backend |
| **TypeScript** | Tipado y estructura del proyecto |
| **Sequelize ORM** | Manejo de base de datos relacional (PostgreSQL) |
| **PostgreSQL** | Base de datos |
| **Docker + Docker Compose** | Contenedorización y despliegue |
| **JWT (jsonwebtoken)** | Autenticación y control de acceso |
| **Bcrypt** | Hashing de contraseñas |
| **Swagger** | Documentación de la API |
| **AES + RSA (crypto)** | Cifrado híbrido en operaciones sensibles |

---

## 📁 **Estructura del proyecto**

```

src/
├── config/
│   └── database.ts
├── controller/
│   ├── authController.ts
│   ├── cliente.ts
│   ├── producto.ts
│   └── pedido.ts
├── dao/
│   ├── cliente.dao.ts
│   ├── producto.dao.ts
├── dto/
│   ├── cliente.dto.ts
│   ├── producto.dto.ts
│   └── pedido.dto.ts
├── middleware/
│   ├── authMiddleware.ts
│   ├── roleMiddleware.ts
│   └── validacionMiddleware.ts
├── models/
│   ├── usuario.ts
│   ├── cliente.ts
│   ├── producto.ts
│   ├── pedido.ts
│   └── index.ts
├── routes/
│   ├── authRoutes.ts
│   ├── clienteRoutes.ts
│   ├── productoRoutes.ts
│   └── pedidoRoutes.ts
├── seeders/
│   └── seed.ts
├── services/
├── utils/
│   ├── generarToken.ts
│   └── swagger.ts
├── server.ts
├── Dockerfile
├── docker-compose.yml
├── tsconfig.json
├── package.json
└── .env

````

---

## 🚀 **Instalación y configuración**

### 🔹 1. Clonar el repositorio
```bash
git clone https://github.com/<tu-usuario>/SportsLine.git
cd SportsLine
````

### 🔹 2. Instalar dependencias

```bash
npm install
```

### 🔹 3. Crear archivo `.env` en la raíz del proyecto

```env
PORT=3000

# PostgreSQL
DB_NAME=sportsline_db
DB_USER=postgres
DB_PASS=postgres
DB_HOST=db
DB_PORT=5432

# JWT
JWT_SECRET=super_secret_key
```

---

## 🐳 **Ejecución con Docker**

### 🔹 Levantar los contenedores

```bash
docker compose up -d --build
```

Esto creará:

* Un contenedor de PostgreSQL (`sportline-db`)
* Un contenedor de Node.js (`sportline-app`)

### 🔹 Verificar que ambos estén activos

```bash
docker compose ps
```

Salida esperada:

```
NAME              IMAGE           COMMAND                  SERVICE   STATUS
sportline-app-1   sportline-app   "npm run dev"            app       Up
sportline-db-1    postgres:15     "docker-entrypoint.s…"   db        Up
```

---

## 🌱 **Inicializar datos (Seeders)**

Ejecuta el seeder para crear un **usuario administrador** y algunos productos de ejemplo:

```bash
npm run seed
```

---

## 🧩 **Ejecución local (sin Docker)**

Si prefieres ejecutarlo sin contenedores:

```bash
npm run dev
```

El servidor estará disponible en:

> [http://localhost:3000](http://localhost:3000)

Documentación Swagger:

> [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

---

## 🔐 **Autenticación**

El sistema usa **JWT (JSON Web Tokens)**.

1. Crea un usuario mediante `/auth/register`
2. Inicia sesión en `/auth/login`
3. Usa el token devuelto en el encabezado:

```
Authorization: Bearer <tu_token>
```

---

## 🧾 **Endpoints principales**

### 🧍 Clientes

| Método | Ruta            | Descripción                |
| ------ | --------------- | -------------------------- |
| GET    | `/clientes`     | Obtener todos los clientes |
| GET    | `/clientes/:id` | Obtener cliente por ID     |
| POST   | `/clientes`     | Crear cliente              |
| PUT    | `/clientes/:id` | Actualizar cliente         |
| DELETE | `/clientes/:id` | Eliminar cliente           |

---

### 📦 Productos

| Método | Ruta             | Descripción                 |
| ------ | ---------------- | --------------------------- |
| GET    | `/productos`     | Obtener todos los productos |
| GET    | `/productos/:id` | Obtener producto por ID     |
| POST   | `/productos`     | Crear producto              |
| PUT    | `/productos/:id` | Actualizar producto         |
| DELETE | `/productos/:id` | Eliminar producto           |

---

### 🧾 Pedidos

| Método | Ruta                    | Descripción                           |
| ------ | ----------------------- | ------------------------------------- |
| POST   | `/pedidos`              | Registrar nuevo pedido (reduce stock) |
| GET    | `/pedidos`              | Consultar todos los pedidos           |
| GET    | `/pedidos?clienteId=1`  | Filtrar por cliente                   |
| GET    | `/pedidos?productoId=2` | Filtrar por producto                  |
| GET    | `/pedidos/:id`          | Obtener pedido específico             |

---

## 🔒 **Cifrado híbrido (AES + RSA)**

Las operaciones sensibles (como el registro de pedidos) usan **cifrado simétrico AES-256-CBC** y claves **RSA públicas/privadas** opcionales para garantizar seguridad y trazabilidad.

Ejemplo:

```js
const cipher = crypto.createCipheriv("aes-256-cbc", AES_KEY, AES_IV);
let encrypted = cipher.update(JSON.stringify(pedido), "utf8", "base64");
encrypted += cipher.final("base64");
```

Esto protege datos financieros o transaccionales sensibles antes de ser transmitidos.

---

## 📘 **Swagger API Docs**

Una vez el servidor esté corriendo, accede a:

👉 [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

Allí podrás:

* Ver todos los endpoints clasificados por módulo
* Probar las peticiones (GET, POST, PUT, DELETE) directamente
* Visualizar ejemplos de request/response

---

## 🧠 **Validaciones**

Todas las entidades (`clientes`, `productos`, `pedidos`) incluyen validaciones implementadas con **express-validator**.

Ejemplo (DTO de producto):

```ts
body("nombre").notEmpty().withMessage("El nombre es obligatorio");
body("precio").isDecimal().withMessage("El precio debe ser numérico");
```

---

## 🧮 **Base de datos (relaciones)**

* Un **Cliente** puede tener muchos **Pedidos**
* Un **Pedido** puede tener muchos **Productos** (relación muchos a muchos)
* Un **Producto** puede pertenecer a varios **Pedidos**

Diagrama lógico simplificado:

```
Cliente ───< Pedido >─── Producto
```

Tabla intermedia: `pedido_producto`
Campos: `pedidoId`, `productoId`, `cantidad`, `subtotal`

---

## 🧩 **Scripts NPM**

| Comando         | Descripción                                     |
| --------------- | ----------------------------------------------- |
| `npm run dev`   | Ejecuta el servidor en modo desarrollo          |
| `npm run build` | Compila TypeScript a JavaScript                 |
| `npm start`     | Ejecuta el servidor desde la carpeta `dist`     |
| `npm run seed`  | Ejecuta los seeders para cargar datos iniciales |

---

## 🧠 **Criterios de aceptación cumplidos**

✅ CRUD de clientes y productos
✅ Registro y consulta de pedidos
✅ Validación de stock y reducción automática
✅ Cifrado híbrido implementado
✅ Swagger documentando todos los endpoints
✅ API lista para despliegue en Docker o local

---

## ✨ **Autor**

👤 **Cristian C.C.**
Desarrollador Backend | Node.js | TypeScript | PostgreSQL
📧 Contacto: *cristianczz1928@gmail.com*

---

## 🏁 **Licencia**

Este proyecto se distribuye bajo licencia **MIT**.
Puedes modificarlo, usarlo o mejorarlo libremente citando al autor.

---

```

---

## 💡 Recomendación final
👉 Guarda este archivo como `README.md` en la raíz del proyecto.  
👉 Si vas a entregarlo en GitHub, este archivo se mostrará automáticamente como presentación principal del repositorio.
