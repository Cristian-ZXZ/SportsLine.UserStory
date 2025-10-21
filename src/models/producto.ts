import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../config/database';

export class Producto extends Model {
  public id!: number;
  public nombre!: string;
  public codigo!: string;
  public precio!: number;
  public stock!: number;
}

Producto.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING, allowNull: false },
    codigo: { type: DataTypes.STRING, allowNull: false, unique: true },
    precio: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    stock: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 }
  },
  {
    sequelize,
    tableName: 'productos',
    timestamps: true
  }
);

export default Producto;
