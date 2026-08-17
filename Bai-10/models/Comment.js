let comments = [
  { id: 1, postId: 1, content: 'Bài viết rất hay!', userId: 2 },
  { id: 2, postId: 1, content: 'Cảm ơn tác giả nhiều.', userId: 3 },
  { id: 3, postId: 2, content: 'Kiến thức rất bổ ích.', userId: 2 }
];

const create = (data) => {
  const newId = comments.length > 0 ? Math.max(...comments.map(c => c.id)) + 1 : 1;
  const newComment = {
    id: newId,
    postId: Number(data.postId),
    content: data.content,
    userId: data.userId || 1
  };
  comments.push(newComment);
  return newComment;
};

const findByPostId = (postId) => {
  const numericPostId = Number(postId);
  return comments.filter(c => c.postId === numericPostId);
};

const deleteByPostId = (postId) => {
  const numericPostId = Number(postId);
  const initialLength = comments.length;
  comments = comments.filter(c => c.postId !== numericPostId);
  const deletedCount = initialLength - comments.length;
  return deletedCount;
};

const getAll = () => {
  return comments;
};

module.exports = {
  create,
  findByPostId,
  deleteByPostId,
  getAll
};
