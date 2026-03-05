import { db } from './db';
import type { Topic } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const TopicService = {
  async getAll(): Promise<Topic[]> {
    return db.topics.orderBy('order').toArray();
  },

  async getById(id: string): Promise<Topic | undefined> {
    return db.topics.get(id);
  },

  async create(topic: Omit<Topic, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const id = uuidv4();
    const now = new Date();
    await db.topics.add({
      ...topic,
      id,
      createdAt: now,
      updatedAt: now
    });
    return id;
  },

  async update(id: string, updates: Partial<Omit<Topic, 'id' | 'createdAt'>>): Promise<void> {
    await db.topics.update(id, {
      ...updates,
      updatedAt: new Date()
    });
  },

  async delete(id: string): Promise<void> {
    await db.topics.delete(id);
  },

  async reorder(topics: { id: string; order: number }[]): Promise<void> {
    await Promise.all(
      topics.map(t => db.topics.update(t.id, { order: t.order }))
    );
  }
};
