import bcrypt from "bcrypt";
const SALT = Number(process.env.SALT);

export const hashPassword = (password) => {
  return bcrypt.hashSync(password, SALT);
};

export const comparePassword = (password, hashedPassword) => {
  return bcrypt.compareSync(password, hashedPassword);
};