require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const todosRouter = require('./routes/todos');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/todos', todosRouter);

// Global error handler
app.use(errorHandler);

// Server start
const PORT = process.env.PORT || 4000;

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully');
  } catch (error) {
    console.error('Database connection failed:', error);
  }
});
