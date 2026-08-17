const express = require('express');
const AppError = require('./utils/AppError');

const app = express();
const PORT = 3000;

app.use(express.json());

// Mảng dữ liệu mẫu users
const users = [
  { id: 1, name: 'Nguyễn Văn A', email: 'a@example.com' },
  { id: 2, name: 'Trần Thị B', email: 'b@example.com' }
];

// GET /users/secret
app.get('/users/secret', (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return next(new AppError('Chưa xác thực', 401));
  }

  res.status(200).json({ success: true, message: 'Chào mừng bạn đến với khu vực bảo mật!' });
});

// GET /users/:id
app.get('/users/:id', (req, res, next) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return next(new AppError('Không tìm thấy user', 404));
  }

  res.status(200).json({ success: true, data: user });
});

// POST /users
app.post('/users', (req, res, next) => {
  const { name, email } = req.body;

  if (!email) {
    return next(new AppError('Thiếu trường email', 400));
  }

  const newUser = {
    id: users.length + 1,
    name: name || 'Người dùng mới',
    email
  };
  users.push(newUser);

  res.status(201).json({ success: true, data: newUser });
});

// Global Error Handling Middleware (đặt cuối cùng, đúng 4 tham số)
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server Bài 8 đang chạy tại http://localhost:${PORT}`);
  });
}

module.exports = app;
