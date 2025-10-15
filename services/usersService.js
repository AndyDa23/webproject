// services/usersService.js
const db = require('../models');

exports.getAll = async () => {
  return await db.User.findAll();
};

exports.getById = async (id) => {
  return await db.User.findByPk(id);
};

exports.create = async (data) => {
  return await db.User.create(data);
};

exports.update = async (id, data) => {
  const user = await db.User.findByPk(id);
  if (!user) return null;
  await user.update(data);
  return user;
};

exports.delete = async (id) => {
  const user = await db.User.findByPk(id);
  if (!user) return null;
  await user.destroy();
  return user;
};