const express = require('express');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/api/products', productRoutes);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server Bài 6 đang chạy tại http://localhost:${PORT}`);
  });
}

module.exports = app;
