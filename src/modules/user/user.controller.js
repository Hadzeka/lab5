const service = require('./user.service');

module.exports = {
  getAll: (req, res) => {
    const users = service.getAll();
    res.status(200).json(users);
  },
  getById: (req, res) => {
    const user = service.getById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json(user);
  },
  getUserPosts: (req, res) => {
    const user = service.getById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    const posts = service.getUserPosts(req.params.id);
    res.status(200).json(posts);
  },
  getUserComments: (req, res) => {
    const user = service.getById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    const comments = service.getUserComments(req.params.id);
    res.status(200).json(comments);
  },
  create: (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }
    const newUser = service.create({ name, email });
    res.status(201).json(newUser);
  },
  update: (req, res) => {
    const updated = service.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'User not found' });
    res.status(200).json(updated);
  },
  delete: async (req, res) => {
    const deleted = await service.delete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'User not found' });
    res.status(204).send();
  }
};
