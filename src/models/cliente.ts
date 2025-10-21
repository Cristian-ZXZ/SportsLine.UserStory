import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../config/database';

export class Cliente extends Model {
  public id!: number;
  public nombre!: string;
  public email?: string;
  public telefono?: string;
}

Cliente.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: true },
    telefono: { type: DataTypes.STRING, allowNull: true }
  },
  {
    sequelize,
    tableName: 'clientes',
    timestamps: true
  }
);

export default Cliente;
