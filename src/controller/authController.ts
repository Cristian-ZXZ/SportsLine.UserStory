import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { Usuario } from '../models/usuario';
import { generateToken } from '../utils/generarToken';

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { nombre, email, password, rol } = req.body;

    // Validar campos
    if (!nombre || !email || !password) {
      return res.status(400).json({ message: 'Faltan campos requeridos' });
    }

    const existingUser = await Usuario.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'El email ya está en uso' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await Usuario.create({
      nombre,
      email,
      password: hashedPassword,
      rol: rol || 'vendedor'
    });

    res.status(201).json({
      message: 'Usuario creado exitosamente',
      usuario: { id: newUser.id, nombre: newUser.nombre, email: newUser.email, rol: newUser.rol }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error en el registro', error });
  }
};

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email y contraseña requeridos' });

    const user = await Usuario.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(401).json({ message: 'Credenciales inválidas' });

    const token = generateToken({ id: user.id, rol: user.rol });

    res.json({
      message: 'Inicio de sesión exitoso',
      token,
      usuario: { id: user.id, nombre: user.nombre, rol: user.rol }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error en login', error });
  }
};
