import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../config/database';

export class Usuario extends Model {
  public id!: number;
  public nombre!: string;
  public email!: string;
  public password!: string;
  public rol!: 'admin' | 'vendedor';
}

Usuario.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    rol: { type: DataTypes.ENUM('admin', 'vendedor'), allowNull: false, defaultValue: 'vendedor' }
  },
  {
    sequelize,
    tableName: 'usuarios',
    timestamps: true
  }
);

export default Usuario;
