import { sequelize } from '../config/database';
import Usuario from './usuario';
import Producto from './producto';
import Cliente from './cliente';

export const initDb = async () => {
  await sequelize.authenticate();
  await sequelize.sync({ alter: true });
  console.log('✅ Base de datos sincronizada');
};

export { Usuario, Producto, Cliente };
