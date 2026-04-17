const service = require('./post.service');

module.exports = {
  getAll: (req, res) => {
    const posts = service.getAll();
    res.status(200).json(posts);
  },
  
  getById: (req, res) => {
    const post = service.getById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    res.status(200).json(post);
  },
  
  getPostUser: (req, res) => {
    const user = service.getPostUser(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'Post or user not found' });
    }
    res.status(200).json(user);
  },
  
  getPostComments: (req, res) => {
    const comments = service.getPostComments(req.params.id);
    res.status(200).json(comments);
  },
  
  create: (req, res) => {
    const { title, content, userId } = req.body;
    if (!title || !content || !userId) {
      return res.status(400).json({ error: 'Title, content and userId are required' });
    }
    
    try {
      const newPost = service.create({ title, content, userId });
      res.status(201).json(newPost);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  },
  
  update: (req, res) => {
    const updatedPost = service.update(req.params.id, req.body);
    if (!updatedPost) {
      return res.status(404).json({ error: 'Post not found' });
    }
    res.status(200).json(updatedPost);
  },
  
  delete: async (req, res) => {
    const deleted = await service.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Post not found' });
    }
    res.status(204).send();
  }
};