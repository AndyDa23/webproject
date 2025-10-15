const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");

// Подключаем модели и Sequelize
const db = require("./models");

const userRoutes = require("./routes/users");
const taskRoutes = require("./routes/tasks");
const emailRoutes = require("./routes/emails");

const app = express();
const port = 3000;

// Middleware для парсинга JSON
app.use(express.json());

// Подключение к PostgreSQL с повторными попытками
const connectWithRetry = async () => {
  const maxRetries = 10;
  let retryCount = 0;

  while (retryCount < maxRetries) {
    try {
      await db.sequelize.authenticate();
      console.log("✅ Успешное подключение к PostgreSQL");
      return true;
    } catch (err) {
      retryCount++;
      console.error(`❌ Попытка подключения ${retryCount}/${maxRetries} не удалась:`, err.message);
      await new Promise(resolve => setTimeout(resolve, 3000)); // ждём 3 секунды
    }
  }

  console.error("💀 Не удалось подключиться к базе данных после нескольких попыток");
  return false;
};

// Запуск сервера после успешного подключения к БД
const startServer = async () => {
  const connected = await connectWithRetry();
  if (!connected) {
    console.error("🛑 Сервер не запущен из-за ошибки подключения к БД");
    process.exit(1);
  }

  // Подключаем роуты
  app.use("/users", userRoutes);
  app.use("/tasks", taskRoutes);
  app.use("/emails", emailRoutes);
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  // Запуск Express-сервера
  app.listen(port, () => {
    console.log(`🚀 Сервер запущен: http://localhost:${port}`);
    console.log(`📘 Swagger UI: http://localhost:${port}/api-docs`);
  });
};

startServer();