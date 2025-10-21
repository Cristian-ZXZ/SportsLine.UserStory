import dotenv from 'dotenv';
dotenv.config();

import bcrypt from 'bcrypt';
import { initDb } from '../models';
import { Usuario } from '../models/usuario';
import { Producto } from '../models/producto';

const run = async () => {
  try {
    await initDb();

    const adminEmail = 'admin@sportsline.com';
    const existingAdmin = await Usuario.findOne({ where: { email: adminEmail } });

    if (!existingAdmin) {
      const hash = await bcrypt.hash('Admin#1234', 10);
      await Usuario.create({
        nombre: 'Admin Inicial',
        email: adminEmail,
        password: hash,
        rol: 'admin'
      });
      console.log('Usuario admin creado');
    } else {
      console.log('Admin ya existe');
    }

    const productos = [
      { nombre: 'Balón de fútbol', codigo: 'BALON100', precio: 49.99, stock: 20 },
      { nombre: 'Camiseta deportiva', codigo: 'CAMI200', precio: 29.99, stock: 50 },
      { nombre: 'Zapatos de entrenamiento', codigo: 'ZAPA300', precio: 79.99, stock: 15 }
    ];

    for (const p of productos) {
      const exists = await Producto.findOne({ where: { codigo: p.codigo } });
      if (!exists) {
        await Producto.create(p as any);
        console.log('Producto creado:', p.codigo);
      }
    }

    console.log('🌱Seed completado');
    process.exit(0);
  } catch (err) {
    console.error('Error en seed:', err);
    process.exit(1);
  }
};

run();
