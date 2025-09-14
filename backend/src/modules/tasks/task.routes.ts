import { Router } from 'express';
import { requireAuth } from '../../middlewares/auth';
import { listTasks, createTask, updateTask, deleteTask } from './task.controller';

const taskRouter = Router();

taskRouter.use(requireAuth);

taskRouter.get('/', listTasks);
taskRouter.post('/', createTask);
taskRouter.put('/:id', updateTask);
taskRouter.delete('/:id', deleteTask);

export default taskRouter;