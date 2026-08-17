let products = [
  { id: 1, name: 'Laptop Dell XPS 13', price: 1500, quantity: 10 },
  { id: 2, name: 'iPhone 15 Pro', price: 1200, quantity: 15 },
  { id: 3, name: 'Tai nghe Sony WH-1000XM5', price: 350, quantity: 20 }
];

const getAll = () => {
  return products;
};

const create = (data) => {
  const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
  const newProduct = {
    id: newId,
    name: data.name,
    price: Number(data.price),
    quantity: Number(data.quantity)
  };
  products.push(newProduct);
  return newProduct;
};

const findById = (id) => {
  const numericId = Number(id);
  return products.find(p => p.id === numericId);
};

module.exports = {
  getAll,
  create,
  findById
};
