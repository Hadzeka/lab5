class Post {
  constructor(id, title, content, userId, createdAt) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.userId = userId;
    this.createdAt = createdAt || new Date().toISOString();
  }
}

module.exports = Post;