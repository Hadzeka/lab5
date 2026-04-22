import express, { Express, Request, Response } from 'express';
import userRouter from './modules/user/user.router';
import postRouter from './modules/post/post.router';
import commentRouter from './modules/comment/comment.router';
import { logger } from './common/logger';
import { requestLogger } from './common/logger';
import { errorHandler } from './common/errorHandler';

// Глобальные обработчики
process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception:', err);
  setTimeout(() => {
    process.exit(1); // завершаем процесс после записи лога
  }, 1000);
});

process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled Rejection:', reason);
  setTimeout(() => {
    process.exit(1);
  }, 1000);
});


// Демонстрация uncaughtException
//throw new Error('Test uncaught exception');

// Демонстрация unhandledRejection
//Promise.reject(new Error('Test unhandled rejection'));


const app: Express = express();
const PORT: number = 4000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Логирование запросов
app.use(requestLogger);

// Роутеры
app.use('/users', userRouter);
app.use('/posts', postRouter);
app.use('/comments', commentRouter);

app.get('/', (_req: Request, res: Response) => {
  res.send('🚀 Blog REST API is working!');
});

// 404
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

// Обработчик ошибок
app.use(errorHandler);

app.listen(PORT, () => {
  logger.info(`✅ Server running on http://localhost:${PORT}`);
});