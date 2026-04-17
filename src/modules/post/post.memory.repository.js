const posts = [];

module.exports = {
  findAll: () => [...posts],
  findById: (id) => posts.find(p => p.id === id),
  findByUserId: (userId) => posts.filter(p => p.userId === userId),
  create: (data) => {
    const newPost = { id: Date.now().toString(), ...data, createdAt: new Date().toISOString() };
    posts.push(newPost);
    return newPost;
  },
  update: (id, data) => {
    const index = posts.findIndex(p => p.id === id);
    if (index === -1) return null;
    posts[index] = { ...posts[index], ...data };
    return posts[index];
  },
  delete: (id) => {
    const index = posts.findIndex(p => p.id === id);
    if (index === -1) return false;
    posts.splice(index, 1);
    return true;
  }
};
