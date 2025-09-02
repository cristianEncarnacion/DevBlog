import * as UserModel from "../models/User.js";
import { hashPassword, comparePassword } from "../utils/bcrypt.js";
import { generarToken } from "../utils/jwt.js";

export const changePassword = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Faltan datos obligatorios" });
    }
    const user = await UserModel.findUserByEmail(email);
    if (!user) return res.status(404).json({ error: "Usuario no encontrado" });
    const hashedPassword = hashPassword(password);
    await UserModel.updateUser(user.id, { name: user.name, lastname: user.lastname, username: user.username, password: hashedPassword });
    res.status(200).json({ message: "Contraseña actualizada correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al actualizar contraseña" });
  }
};

export const createUser = async (req, res) => {
  try {
    const { name, lastname, username, email, password, confirmPassword } = req.body;
    if (!name || !lastname || !username || !email || !password || !confirmPassword) {
      return res.status(400).json({ error: "Favor completar todos los datos" });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ error: "Las contraseñas no son iguales" });
    }
    const hashedPassword = hashPassword(password);
    const user = await UserModel.findUserByEmail(email);
    if (!user) {
      await UserModel.createUser({ name, lastname, username, email, password: hashedPassword });
      return res.status(201).json({ messge: "Usuario creado correctamente", status: 201 });
    } else {
      return res.status(400).json({ error: "El usuario ya existe" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear usuario" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Favor completar todos los datos" });
    }
    const user = await UserModel.findUserByEmail(email);
    if (user) {
      const hashedPassword = user.password;
      const comparedPassword = comparePassword(password, hashedPassword);
      if (!comparedPassword) {
        return res.status(400).json({ error: "Datos incorrectos" });
      }
      const token = generarToken(user);
      return res.status(200).json({ message: "Usuario autenticado", user, token });
    } else {
      return res.status(400).json({ error: "El usuario no existe" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al autenticar usuario" });
  }
};

export const getUser = async (req, res) => {
  try {
    const user = await UserModel.findUserById(req.user.id);
    if (!user) return res.status(404).json({ error: "Usuario no encontrado" });
    // Solo devolver los campos públicos
    const { name, lastname, username, email } = user;
    res.status(200).json({ user: { name, lastname, username, email } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener usuario" });
  }
};

export const updateUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, lastname, username, password, newPassword } = req.body;
    if (!name || !lastname || !username) {
      return res.status(400).json({ error: "Faltan datos obligatorios" });
    }
    let hashedPassword = undefined;
    if (password && newPassword) {
      const user = await UserModel.findUserById(userId);
      if (!user) return res.status(404).json({ error: "Usuario no encontrado" });
      const valid = comparePassword(password, user.password);
      if (!valid) return res.status(400).json({ error: "Contraseña actual incorrecta" });
      hashedPassword = hashPassword(newPassword);
    }
    const user = await UserModel.findUserById(userId);
    await UserModel.updateUser(userId, {
      name,
      lastname,
      username,
      password: hashedPassword || user.password
    });
    res.status(200).json({ message: "Usuario actualizado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al actualizar usuario" });
  }
};