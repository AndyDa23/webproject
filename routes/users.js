// routes/users.js
const express = require("express");
const router = express.Router();
const validationMiddleware = require("../middleware/validationMiddleware");
const { createUser, updateUser } = require("../validators/userValidator");
const usersService = require('../services/usersService');

// GET /users
router.get("/", async (req, res) => {
  const users = await usersService.getUsers();
  res.json({ users });
});

// GET /users/:id
router.get("/:id", async (req, res) => {
  const users = await usersService.getUsers();
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: "Пользователь не найден" });
  }
  res.json({ user });
});

// POST /users
router.post("/", validationMiddleware(createUser), async (req, res) => {
  try {
    const savedUser = await usersService.addUser(req.validatedBody);
    res.status(201).json({
      message: "Пользователь создан и сохранён",
      savedUser
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Не удалось сохранить пользователя"
    });
  }
});

// PUT /users/:id
router.put("/:id", validationMiddleware(updateUser), async (req, res) => {
  try {
    const updatedUser = await usersService.updateUser(req.params.id, req.validatedBody);
    res.json({
      message: "Пользователь обновлён",
      updatedUser
    });
  } catch (error) {
    if (error.message === "Пользователь не найден") {
      return res.status(404).json({ message: "Пользователь не найден" });
    }
    res.status(500).json({ message: "Не удалось обновить пользователя" });
  }
});

// DELETE /users/:id
router.delete("/:id", async (req, res) => {
  try {
    await usersService.deleteUser(req.params.id);
    return res.status(200).send();
  } catch (error) {
    if (error.message === "Пользователь не найден") {
      return res.status(404).json({ message: "Пользователь не найден" });
    }
    return res.status(500).json({ message: "Не удалось удалить пользователя" });
  }
});

module.exports = router;