import jwt from "jsonwebtoken";

export const generarToken = (payload) => {
  const secret = process.env.SECRET_KEY;
  const options = { expiresIn: process.env.EXPIRE_TOKEN };
  return jwt.sign(payload, secret, options);
};