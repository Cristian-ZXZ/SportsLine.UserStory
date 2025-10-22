import { Model, DataTypes } from "sequelize";
import { sequelize } from "../config/database";
import { Cliente } from "./cliente";
import { Producto } from "./producto";

export class Pedido extends Model {
  public id!: number;
  public clienteId!: number;
  public total!: number;
  public fecha!: Date;
}

Pedido.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    clienteId: { type: DataTypes.INTEGER, allowNull: false },
    total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    fecha: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  },
  {
    sequelize,
    tableName: "pedidos",
    timestamps: true,
  }
);

// 🔗 Relación muchos a muchos (pedido-producto)
export const PedidoProducto = sequelize.define(
  "PedidoProducto",
  {
    cantidad: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
    subtotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  },
  { tableName: "pedido_producto", timestamps: false }
);

// Establecemos las relaciones
Cliente.hasMany(Pedido, { foreignKey: "clienteId" });
Pedido.belongsTo(Cliente, { foreignKey: "clienteId" });

Pedido.belongsToMany(Producto, { through: PedidoProducto });
Producto.belongsToMany(Pedido, { through: PedidoProducto });
