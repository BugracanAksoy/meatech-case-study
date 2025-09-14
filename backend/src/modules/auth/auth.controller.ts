import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import type { SignOptions } from 'jsonwebtoken';
import { prisma } from '../../prisma/client';
import { env } from '../../config/env';
import { RegisterSchema, LoginSchema } from './auth.schema';

export async function register(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = RegisterSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: { code: 'VALIDATION_ERROR', message: parsed.error.issues[0].message }
      });
    }
    const { username, password } = parsed.data;

    const existing = await prisma.user.findUnique({ where: { username } });
    if (existing) {
      return res.status(409).json({
        error: { code: 'DUPLICATE', message: 'Username already exists' }
      });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { username, password: hash },
      select: { id: true, username: true }
    });

    return res.status(201).json(user);
  } catch (err: any) {
    if (err?.code === 'P2002') {
      return res.status(409).json({ error: { code: 'DUPLICATE', message: 'Username already exists' } });
    }
    return next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = LoginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: { code: 'VALIDATION_ERROR', message: parsed.error.issues[0].message }
      });
    }
    const { username, password } = parsed.data;

    const user = await prisma.user.findUnique({ where: { username } });

    if (!user) {
      return res.status(401).json({ error: { code: 'INVALID_CREDENTIALS', message: 'Invalid credentials' } });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(401).json({ error: { code: 'INVALID_CREDENTIALS', message: 'Invalid credentials' } });
    }

    const expiresIn: SignOptions['expiresIn'] =
        /^\d+$/.test(env.JWT_EXPIRES_IN)
            ? Number(env.JWT_EXPIRES_IN)                 // e.g., "3600" -> 3600
            : (env.JWT_EXPIRES_IN as unknown as SignOptions['expiresIn']); // e.g., "1h", "7d"

    const token = jwt.sign(
        { sub: user.id, username: user.username },
        env.JWT_SECRET,
        { expiresIn }
    );

    return res.json({ token });
  } catch (err) {
    return next(err);
  }
}
