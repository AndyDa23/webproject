// validators/userValidator.js
const { body } = require('express-validator');

// Правила для создания пользователя
const createUser = [
  body('name')
    .isString().withMessage('Имя должно быть строкой')
    .trim()
    .notEmpty().withMessage('Имя обязательно'),
  body('email')
    .isEmail().withMessage('Неверный формат email')
    .normalizeEmail(),
  body('age')
    .optional({ nullable: true })
    .isInt({ min: 0 }).withMessage('Возраст должен быть целым числом >= 0')
];

// Правила для обновления пользователя (все поля опциональны)
const updateUser = [
  body('name')
    .optional({ nullable: true, checkFalsy: true })
    .isString().withMessage('Имя должно быть строкой')
    .trim()
    .notEmpty().withMessage('Имя не может быть пустым'),
  body('email')
    .optional({ nullable: true, checkFalsy: true })
    .isEmail().withMessage('Неверный формат email')
    .normalizeEmail(),
  body('age')
    .optional({ nullable: true, checkFalsy: true })
    .isInt({ min: 0 }).withMessage('Возраст должен быть целым числом >= 0')
];

module.exports = { createUser, updateUser };