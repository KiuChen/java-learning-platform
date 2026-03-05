import { db } from './db';
import type { Note } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const NoteService = {
  async getAll(): Promise<Note[]> {
    return db.notes.orderBy('createdAt').reverse().toArray();
  },

  async getById(id: string): Promise<Note | undefined> {
    return db.notes.get(id);
  },

  async create(note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const id = uuidv4();
    const now = new Date();
    await db.notes.add({
      ...note,
      id,
      createdAt: now,
      updatedAt: now
    });
    return id;
  },

  async update(id: string, updates: Partial<Omit<Note, 'id' | 'createdAt'>>): Promise<void> {
    await db.notes.update(id, {
      ...updates,
      updatedAt: new Date()
    });
  },

  async delete(id: string): Promise<void> {
    await db.notes.delete(id);
  },

  async search(query: string): Promise<Note[]> {
    const lowerQuery = query.toLowerCase();
    const notes = await db.notes.toArray();
    return notes.filter(note =>
      note.title.toLowerCase().includes(lowerQuery) ||
      note.content.toLowerCase().includes(lowerQuery)
    );
  },

  async getByTags(tags: string[]): Promise<Note[]> {
    const notes = await db.notes.toArray();
    return notes.filter(note =>
      tags.some(tag => note.tags?.includes(tag))
    );
  },

  async getAllTags(): Promise<string[]> {
    const notes = await db.notes.toArray();
    const tags = new Set<string>();
    notes.forEach(note => {
      note.tags?.forEach(tag => tags.add(tag));
    });
    return Array.from(tags);
  },

  async toggleFavorite(id: string): Promise<void> {
    const note = await db.notes.get(id);
    if (note) {
      await db.notes.update(id, {
        isFavorite: !note.isFavorite,
        updatedAt: new Date()
      });
    }
  },

  async getByTopic(topicId: string): Promise<Note[]> {
    return db.notes.where('topicId').equals(topicId).toArray();
  }
};
