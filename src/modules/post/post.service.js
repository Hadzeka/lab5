const repo = require('./post.memory.repository');
const userRepo = require('../user/user.memory.repository');
const commentRepo = require('../comment/comment.memory.repository');

module.exports = {
  getAll: () => repo.findAll(),
  
  getById: (id) => repo.findById(id),
  
  create: (postData) => {
    // Проверяем, существует ли пользователь
    const user = userRepo.findById(postData.userId);
    if (!user) {
      throw new Error('User not found');
    }
    return repo.create(postData);
  },
  
  update: (id, postData) => repo.update(id, postData),
  
  delete: async (id) => {
    // Удаляем все комментарии к посту
    const postComments = commentRepo.findByPostId(id);
    for (const comment of postComments) {
      commentRepo.delete(comment.id);
    }
    return repo.delete(id);
  },
  
  getPostUser: (postId) => {
    const post = repo.findById(postId);
    if (!post) return null;
    return userRepo.findById(post.userId);
  },
  
  getPostComments: (postId) => commentRepo.findByPostId(postId)
};