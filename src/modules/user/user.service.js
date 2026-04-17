const repo = require('./user.memory.repository');
const postRepo = require('../post/post.memory.repository');
const commentRepo = require('../comment/comment.memory.repository');

module.exports = {
  getAll: () => repo.findAll(),
  
  getById: (id) => repo.findById(id),
  
  create: (userData) => repo.create(userData),
  
  update: (id, userData) => repo.update(id, userData),
  
  delete: async (id) => {
    // Получаем все посты пользователя
    const userPosts = postRepo.findByUserId(id);
    
    // Удаляем все комментарии к этим постам
    for (const post of userPosts) {
      const postComments = commentRepo.findByPostId(post.id);
      for (const comment of postComments) {
        commentRepo.delete(comment.id);
      }
    }
    
    // Удаляем все посты пользователя
    for (const post of userPosts) {
      postRepo.delete(post.id);
    }
    
    // Удаляем все комментарии пользователя
    const userComments = commentRepo.findByUserId(id);
    for (const comment of userComments) {
      commentRepo.delete(comment.id);
    }
    
    // Удаляем самого пользователя
    return repo.delete(id);
  },
  
  getUserPosts: (userId) => postRepo.findByUserId(userId),
  
  getUserComments: (userId) => commentRepo.findByUserId(userId)
};