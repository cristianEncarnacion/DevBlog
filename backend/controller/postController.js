import * as PostModel from "../models/Post.js";
import db from "../database/db.js";
import { cloudinaryUploader } from "../config/cloudinaryConfig.js";





// Estadísticas globales para dashboard
export const getGlobalStats = async (req, res) => {
  try {
    const [postsRows] = await db.execute('SELECT COUNT(*) as total_posts FROM posts');
    const [usersRows] = await db.execute('SELECT COUNT(*) as total_users FROM users');
    const [viewsRows] = await db.execute(`SELECT COUNT(*) as monthly_views FROM post_views WHERE MONTH(created_at) = MONTH(CURRENT_DATE()) AND YEAR(created_at) = YEAR(CURRENT_DATE())`);
    res.status(200).json({
      total_posts: postsRows[0].total_posts,
      total_users: usersRows[0].total_users,
      monthly_views: viewsRows[0].monthly_views
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener estadísticas globales' });
  }
};

// Crear un post con imagen usando Cloudinary
export const createPostByUserId = async (req, res) => {
  try {
    const { title, tags, summary, content, categoryId, author } = req.body;
    if (!title || !tags || !summary || !content || !categoryId || !author) {
      return res.status(400).json({ error: "Debe completar todos los campos" });
    }

    let imageUrl = null;
    // Si recibes la imagen como base64 en req.body.imageBase64
    if (req.body.imageBase64) {
      const uploadResult = await cloudinaryUploader(req.body.imageBase64);
      imageUrl = uploadResult.secure_url;
    }
    // Si recibes la imagen como archivo (ejemplo: usando express-fileupload o multer solo para buffer, no para guardar en disco)
    // if (req.file) {
    //   const uploadResult = await cloudinaryUploader(req.file.path);
    //   imageUrl = uploadResult.secure_url;
    // }

    const [rows] = await db.execute("SELECT * FROM categories WHERE id=?", [categoryId]);
    if (rows[0]) {
      const result = await PostModel.createPost({
        title,
        tags,
        summary,
        content,
        categoryId,
        userId: req.user.id,
        image: imageUrl,
        author // <-- fix: pass author to model
      });
      res.status(201).json({ message: "Post creado correctamente", data: result });
    } else {
      return res.status(400).json({ error: "La categoría no existe" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error inesperado" });
  }
};

// Obtener todos los posts
export const getPosts = async (req, res) => {
  try {
    const posts = await PostModel.findAllPosts();
    res.status(200).json({ posts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

// Obtener un post por ID
export const getPostsById = async (req, res) => {
  const { id } = req.params;
  try {
    const post = await PostModel.findPostById(id);
    res.status(200).json({ post });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

// Registrar vista de un post (única por usuario)
export const registerPostView = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
  const insert = `INSERT INTO post_views (user_id, post_id) VALUES (?, ?)`;
  try {
    await db.execute(insert, [userId, id]);
    res.status(201).json({ message: "Vista registrada" });
  } catch (err) {
    if (err && err.code === 'ER_DUP_ENTRY') {
      return res.status(200).json({ message: "Vista ya registrada" });
    }
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

// Top posts por score (likes + comments + views)
export const getTopPosts = async (req, res) => {
  const query = `
SELECT 
    p.id,
    p.title,
    p.author,
    p.created_in,
    p.summary,
    cat.name AS category,
    COUNT(DISTINCT v.id) AS views_count,
    COUNT(DISTINCT l.id) AS likes,
    COUNT(DISTINCT c.id) AS comments_count,
    (COUNT(DISTINCT v.id) + COUNT(DISTINCT l.id) + COUNT(DISTINCT c.id)) AS score
FROM posts p
LEFT JOIN categories cat ON cat.id = p.categoryId
LEFT JOIN post_views v ON v.post_id = p.id AND v.created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
LEFT JOIN likes l ON l.post_id = p.id AND l.created_in >= DATE_SUB(NOW(), INTERVAL 7 DAY)
LEFT JOIN comments c ON c.post_id = p.id AND c.created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
GROUP BY p.id, p.title, cat.name
ORDER BY score DESC
LIMIT 3;
  `;
  try {
    const [rows] = await db.execute(query);
    res.status(200).json({ posts: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

// Actualizar un post (por id, permite actualizar imagen con Cloudinary)
export const updatePost = async (req, res) => {
  const { id } = req.params;
  const { title, tags, summary, content, categoryId, imageBase64 } = req.body;
  try {
    // Obtener la imagen actual si no se envía una nueva
    const [old] = await db.execute("SELECT image FROM posts WHERE id = ?", [id]);
    let imageUrl = old[0]?.image || null;
    if (imageBase64) {
      const uploadResult = await cloudinaryUploader(imageBase64);
      imageUrl = uploadResult.secure_url;
    }
    const result = await PostModel.updatePost(id, { title, tags, summary, content, categoryId, image: imageUrl });
    res.status(200).json({ message: "Post actualizado", data: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

// Eliminar un post (por id)
export const deletePost = async (req, res) => {
  const { id } = req.params;
  try {
    await db.execute("DELETE FROM post_views WHERE post_id = ?", [id]);
    await db.execute("DELETE FROM likes WHERE post_id = ?", [id]);
    await db.execute(`DELETE cl FROM comment_likes cl INNER JOIN comments c ON cl.comment_id = c.id WHERE c.post_id = ?`, [id]);
    await db.execute(`DELETE n FROM notifications n INNER JOIN comments c ON n.comment_id = c.id WHERE c.post_id = ?`, [id]);
    await db.execute("DELETE FROM comments WHERE post_id = ?", [id]);
    await db.execute("DELETE FROM notifications WHERE post_id = ?", [id]);
    const result = await PostModel.deletePost(id);
    res.status(200).json({ message: "Post eliminado", data: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

// Obtener posts del usuario actual (dashboard)
export const getMyPosts = async (req, res) => {
  const userId = req.user.id;
  const query = `
    SELECT 
      posts.*,
      (SELECT COUNT(*) FROM comments WHERE comments.post_id = posts.id) as comments_count,
      (SELECT COUNT(*) FROM likes WHERE likes.post_id = posts.id) as likes_count,
      (SELECT COUNT(*) FROM post_views WHERE post_views.post_id = posts.id) as views_count
    FROM posts
    WHERE posts.user_id = ?
    ORDER BY posts.created_in DESC
  `;
  try {
    const [rows] = await db.execute(query, [userId]);
    res.status(200).json({ posts: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};



// 📌 Crear categoría
export const createCategories = (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ error: "Debe ingresar un nombre" });
  }

  db.execute("INSERT INTO categories (name,user_id) VALUES (?,?)", [
    name,
    req.user.id,
  ])
    .then(([rows]) => {
      res.status(201).json({ message: "Categoría creada", data: rows });
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Error en la base de datos" });
    });
};

// 📌 Actualizar categoría
export const updateCategories = (req, res) => {
  const id = req.params.id;
  const { name } = req.body;

  if (name && name !== "") {
    db.execute("UPDATE categories SET name=? WHERE id=?", [name, id])
      .then(([rows]) => {
        res
          .status(200)
          .json({ message: "Categoría actualizada correctamente", data: rows });
      })
      .catch((err) => {
        console.error(err);
        res.status(500).json({ error: "Error en la base de datos" });
      });
  }
};

// 📌 Eliminar categoría
export const deleteCategory = (req, res) => {
  const id = req.params.id;
  db.execute("DELETE FROM categories WHERE id=?", [id])
    .then(([rows]) => {
      res
        .status(200)
        .json({ message: "Categoría eliminada correctamente", data: rows });
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Error en la base de datos" });
    });
};
