// services/emailsService.js
const db = require('../models');

class EmailsService {
  async getAll() {
    return await db.Email.findAll();
  }

  async getById(id) {
    return await db.Email.findByPk(id);
  }

  async create(data) {
    return await db.Email.create(data);
  }

  async update(id, newData) {
    const email = await db.Email.findByPk(id);
    if (!email) return null;
    await email.update(newData);
    return email;
  }

  async delete(id) {
    const email = await db.Email.findByPk(id);
    if (!email) return null;
    await email.destroy();
    return email;
  }
}

module.exports = new EmailsService();