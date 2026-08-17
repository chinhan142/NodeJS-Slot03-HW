let posts = [
  {
    id: 1,
    title: 'Hướng dẫn học Express.js cơ bản',
    content: 'Express.js là framework phổ biến nhất cho Node.js...',
    thumbnailUrl: null,
    authorId: 1
  },
  {
    id: 2,
    title: 'Tìm hiểu về kiến trúc MVC trong Web Development',
    content: 'MVC giúp phân chia rõ ràng trách nhiệm giữa Model, View và Controller...',
    thumbnailUrl: null,
    authorId: 1
  }
];

const getAll = () => {
  return posts;
};

const findById = (id) => {
  const numericId = Number(id);
  return posts.find(p => p.id === numericId);
};

const create = (data) => {
  const newId = posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1;
  const newPost = {
    id: newId,
    title: data.title,
    content: data.content,
    thumbnailUrl: data.thumbnailUrl || null,
    authorId: data.authorId || 1
  };
  posts.push(newPost);
  return newPost;
};

const deleteById = (id) => {
  const numericId = Number(id);
  const index = posts.findIndex(p => p.id === numericId);
  if (index !== -1) {
    const deletedPost = posts[index];
    posts.splice(index, 1);
    return deletedPost;
  }
  return null;
};

module.exports = {
  getAll,
  findById,
  create,
  deleteById
};
