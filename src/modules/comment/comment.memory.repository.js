const comments = [];

module.exports = {
  findAll: () => [...comments],
  findById: (id) => comments.find(c => c.id === id),
  findByUserId: (userId) => comments.filter(c => c.userId === userId),
  findByPostId: (postId) => comments.filter(c => c.postId === postId),
  create: (data) => {
    const newComment = { id: Date.now().toString(), ...data, createdAt: new Date().toISOString() };
    comments.push(newComment);
    return newComment;
  },
  update: (id, data) => {
    const index = comments.findIndex(c => c.id === id);
    if (index === -1) return null;
    comments[index] = { ...comments[index], ...data };
    return comments[index];
  },
  delete: (id) => {
    const index = comments.findIndex(c => c.id === id);
    if (index === -1) return false;
    comments.splice(index, 1);
    return true;
  }
};
