import express, { Express, Request, Response, NextFunction } from 'express';
import userRouter from './modules/user/user.router';
import postRouter from './modules/post/post.router';
import commentRouter from './modules/comment/comment.router';

const app: Express = express();
const PORT: number = 4000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req: Request, _res: Response, next: NextFunction) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use('/users', userRouter);
app.use('/posts', postRouter);
app.use('/comments', commentRouter);

app.get('/', (_req: Request, res: Response) => {
  res.send('🚀 Blog REST API is working!');
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});