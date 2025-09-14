import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { notFound, errorHandler } from './middlewares/error';
import { authRouter } from './modules/auth/auth.routes';
import taskRouter from './modules/tasks/task.routes';
import {env} from "./config/env";

const app = express();

app.use(cors({
  origin: env.FRONTEND_URL,
  credentials: false,
  methods: ['GET','POST','PUT','DELETE']
}));
app.use(helmet());
app.use(express.json());
app.use('/api/auth', authRouter);
app.use('/api/tasks', taskRouter);

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.use(notFound);
app.use(errorHandler);

export default app;
