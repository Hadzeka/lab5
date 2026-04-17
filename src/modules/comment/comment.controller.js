const service = require('./comment.service');

module.exports = {
  getAll: (req, res) => {
    const comments = service.getAll();
    res.status(200).json(comments);
  },
  
  getById: (req, res) => {
    const comment = service.getById(req.params.id);
    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }
    res.status(200).json(comment);
  },
  
  getCommentUser: (req, res) => {
    const user = service.getCommentUser(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'Comment or user not found' });
    }
    res.status(200).json(user);
  },
  
  getCommentPost: (req, res) => {
    const post = service.getCommentPost(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Comment or post not found' });
    }
    res.status(200).json(post);
  },
  
  create: (req, res) => {
    const { content, userId, postId } = req.body;
    if (!content || !userId || !postId) {
      return res.status(400).json({ error: 'Content, userId and postId are required' });
    }
    
    try {
      const newComment = service.create({ content, userId, postId });
      res.status(201).json(newComment);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  },
  
  update: (req, res) => {
    const updatedComment = service.update(req.params.id, req.body);
    if (!updatedComment) {
      return res.status(404).json({ error: 'Comment not found' });
    }
    res.status(200).json(updatedComment);
  },
  
  delete: (req, res) => {
    const deleted = service.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Comment not found' });
    }
    res.status(204).send();
  }
};