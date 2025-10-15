const emailsService = require("../services/emailsService");

exports.getEmails = async (req, res) => {
  try {
    const emails = await emailsService.getAll();
    res.json(emails);
  } catch (error) {
    console.error("Error in getEmails:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

exports.getEmail = async (req, res) => {
  try {
    const id = req.params.id;
    const email = await emailsService.getById(id);
    if (!email) {
      return res.status(404).json({ message: "Email not found" });
    }
    res.json(email);
  } catch (error) {
    console.error("Error in getEmail:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

exports.createEmail = async (req, res) => {
  try {
    const newEmail = await emailsService.create(req.body);
    res.status(201).json(newEmail);
  } catch (error) {
    console.error("Error creating email:", error);
    res.status(400).json({ error: error.message || "Bad request" });
  }
};

exports.updateEmail = async (req, res) => {
  try {
    const id = req.params.id;
    const updated = await emailsService.update(id, req.body);
    if (!updated) {
      return res.status(404).json({ message: "Email not found" });
    }
    res.json(updated);
  } catch (error) {
    console.error("Error updating email:", error);
    res.status(400).json({ error: error.message || "Bad request" });
  }
};

exports.deleteEmail = async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await emailsService.delete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Email not found" });
    }
    res.json({ message: "Email deleted" });
  } catch (error) {
    console.error("Error deleting email:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};