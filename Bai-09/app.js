const express = require('express');
const path = require('path');
const logger = require('./middlewares/logger');
const employeeRoutes = require('./routes/employeeRoutes');

const app = express();
const PORT = 3000;

// Logger toàn cục
app.use(logger);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/employees', employeeRoutes);

// Global Error Handling Middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server Bài 9 đang chạy tại http://localhost:${PORT}`);
  });
}

module.exports = app;
