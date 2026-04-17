class Comment {
  constructor(id, content, userId, postId, createdAt) {
    this.id = id;
    this.content = content;
    this.userId = userId;
    this.postId = postId;
    this.createdAt = createdAt || new Date().toISOString();
  }
}

module.exports = Comment;