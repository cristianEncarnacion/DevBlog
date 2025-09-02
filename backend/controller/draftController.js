import * as DraftModel from "../models/Draft.js";
import { cloudinaryUploader } from "../config/cloudinaryConfig.js";

export const createDraft = async (req, res) => {
  try {
    const { title, tags, summary, content, categoryId, imageBase64 } = req.body;
    if (!title || !categoryId) {
      return res.status(400).json({ error: "Título y categoría son obligatorios" });
    }
    let imageUrl = null;
    if (imageBase64) {
      const uploadResult = await cloudinaryUploader(imageBase64);
      imageUrl = uploadResult.secure_url;
    }
    const result = await DraftModel.createDraft({
      title,
      tags,
      summary,
      content,
      categoryId,
      userId: req.user.id,
      image: imageUrl
    });
    res.status(201).json({ message: "Borrador guardado correctamente", data: result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al guardar el borrador" });
  }
};

export const getMyDrafts = async (req, res) => {
  try {
    const drafts = await DraftModel.findAllDraftsByUser(req.user.id);
    res.status(200).json({ drafts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

export const getDraftById = async (req, res) => {
  try {
    const draft = await DraftModel.findDraftById(req.params.id, req.user.id);
    if (draft) {
      res.status(200).json({ draft });
    } else {
      res.status(404).json({ error: "Borrador no encontrado" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

export const updateDraft = async (req, res) => {
  const { id } = req.params;
  const { title, tags, summary, content, categoryId, imageBase64 } = req.body;
  const userId = req.user.id;
  try {
    const existing = await DraftModel.findDraftById(id, userId);
    if (!existing) {
      return res.status(404).json({ error: "Borrador no encontrado" });
    }
    let imageUrl = existing.image || null;
    if (imageBase64) {
      const uploadResult = await cloudinaryUploader(imageBase64);
      imageUrl = uploadResult.secure_url;
    }
    const result = await DraftModel.updateDraft(id, userId, {
      title,
      tags,
      summary,
      content,
      categoryId,
      image: imageUrl
    });
    res.status(200).json({ message: "Borrador actualizado", data: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

export const publishDraft = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
  try {
    const draft = await DraftModel.findDraftById(id, userId);
    if (!draft) {
      return res.status(404).json({ error: "Borrador no encontrado" });
    }
    await DraftModel.publishDraft(id, userId);
    res.status(200).json({ message: "Borrador publicado exitosamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al publicar borrador" });
  }
};

export const deleteDraft = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
  try {
    const result = await DraftModel.deleteDraft(id, userId);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Borrador no encontrado" });
    }
    res.status(200).json({ message: "Borrador eliminado" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};
