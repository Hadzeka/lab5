const repo = require('./comment.memory.repository');
const userRepo = require('../user/user.memory.repository');
const postRepo = require('../post/post.memory.repository');

module.exports = {
  getAll: () => repo.findAll(),
  
  getById: (id) => repo.findById(id),
  
  create: (commentData) => {
    // Проверяем, существует ли пользователь
    const user = userRepo.findById(commentData.userId);
    if (!user) {
      throw new Error('User not found');
    }
    
    // Проверяем, существует ли пост
    const post = postRepo.findById(commentData.postId);
    if (!post) {
      throw new Error('Post not found');
    }
    
    return repo.create(commentData);
  },
  
  update: (id, commentData) => repo.update(id, commentData),
  
  delete: (id) => repo.delete(id),
  
  getCommentUser: (commentId) => {
    const comment = repo.findById(commentId);
    if (!comment) return null;
    return userRepo.findById(comment.userId);
  },
  
  getCommentPost: (commentId) => {
    const comment = repo.findById(commentId);
    if (!comment) return null;
    return postRepo.findById(comment.postId);
  }
};