import * as CategoryModel from "../models/Category.js";

export const getCategoriesByUserId = async (req, res) => {
  try {
    const rows = await CategoryModel.findCategoriesByUserId(req.user.id);
    res.status(200).json({ data: rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

export const getCategories = async (req, res) => {
  try {
    const rows = await CategoryModel.findAllCategories();
    res.status(200).json({ category: rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

export const createCategories = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ error: "Debe ingresar un nombres" });
    }
    const result = await CategoryModel.createCategory({ name, userId: req.user.id });
    res.status(201).json({ message: "Categoria creada", data: result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

export const updateCategoies = async (req, res) => {
  try {
    const id = req.params.id;
    const { name } = req.body;
    if (name && name !== "") {
      const result = await CategoryModel.updateCategory(id, { name });
      res.status(201).json({ message: "Categoria actualizada correctamente", data: result });
    } else {
      res.status(400).json({ error: "Nombre inválido" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await CategoryModel.deleteCategory(id);
    res.status(201).json({ message: "Categoria eliminada correctamente", data: result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};