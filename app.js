const express = require('express');
const app = express();
const PORT = 4000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, _next) => {
    console.log(`${req.method} ${req.url}`);
    _next();
});

// �������
const userRouter = require('./src/modules/user/user.router');
const postRouter = require('./src/modules/post/post.router');
const commentRouter = require('./src/modules/comment/comment.router');

app.use('/users', userRouter);
app.use('/posts', postRouter);
app.use('/comments', commentRouter);

// �������� �������
app.get('/', (req, res) => {
    res.send('?? Blog REST API is working!');
});

// 404
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res,_next) => {
    console.error(err.stack);
    res.status(500).json({ error: err.message });
});

app.listen(PORT, () => {
    console.log(`? Server running on http://localhost:${PORT}`);
});
