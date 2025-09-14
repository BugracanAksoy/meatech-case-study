import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../prisma/client';
import {TaskCreateSchema, TaskIdParamSchema, TaskUpdateSchema} from './task.schema';

export async function listTasks(req: Request, res: Response, next: NextFunction) {
  try {
    const tasks = await prisma.task.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: 'desc' }
    });
    return res.json(tasks);
  } catch (err) {
    return next(err);
  }
}

export async function createTask(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = TaskCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      const first = parsed.error.issues[0];
      return res.status(400).json({
        error: { code: 'VALIDATION_ERROR', message: first.message }
      });
    }

    const task = await prisma.task.create({
      data: {
        ...parsed.data,
        userId: req.userId!
      }
    });

    return res.status(201).json(task);
  } catch (err) {
    return next(err);
  }
}

export async function updateTask(req: Request, res: Response, next: NextFunction) {
  try {
    const idParsed = TaskIdParamSchema.safeParse(req.params);
    if (!idParsed.success) {
      return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: idParsed.error.issues[0].message } });
    }
    const { id } = idParsed.data;

    const bodyParsed = TaskUpdateSchema.safeParse(req.body);
    if (!bodyParsed.success) {
      return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: bodyParsed.error.issues[0].message } });
    }

    const existing = await prisma.task.findFirst({ where: { id, userId: req.userId } });
    if (!existing) {
      return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Task not found' } });
    }

    const updated = await prisma.task.update({
      where: { id },
      data: bodyParsed.data
    });

    return res.json(updated);
  } catch (err) {
    return next(err);
  }
}

export async function deleteTask(req: Request, res: Response, next: NextFunction) {
  try {
    const idParsed = TaskIdParamSchema.safeParse(req.params);
    if (!idParsed.success) {
      return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: idParsed.error.issues[0].message } });
    }
    const { id } = idParsed.data;

    const existing = await prisma.task.findFirst({ where: { id, userId: req.userId } });
    if (!existing) {
      return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Task not found' } });
    }

    await prisma.task.delete({ where: { id } });

    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
}
