// services/tasksService.js
const db = require('../models');

exports.getAll = async () => {
  return await db.Task.findAll();
};

exports.getById = async (id) => {
  return await db.Task.findByPk(id);
};

exports.create = async (data) => {
  return await db.Task.create(data);
};

exports.update = async (id, data) => {
  const task = await db.Task.findByPk(id);
  if (!task) return null;
  await task.update(data);
  return task;
};

exports.delete = async (id) => {
  const task = await db.Task.findByPk(id);
  if (!task) return null;
  await task.destroy();
  return task;
};