import { db } from './db';
import { seedQuestions, defaultTopics } from '../data/seedQuestions';
import type { Topic, UserProgress } from '../types';
import { v4 as uuidv4 } from 'uuid';

const DB_INIT_KEY = 'java-learning-platform-db-initialized';

export async function initializeDatabase(): Promise<void> {
  const isInitialized = localStorage.getItem(DB_INIT_KEY);

  if (isInitialized) {
    return;
  }

  try {
    // Seed questions
    await db.questions.bulkAdd(seedQuestions);

    // Seed topics
    const topics: Topic[] = defaultTopics.map((t) => ({
      id: uuidv4(),
      name: t.name,
      description: `Learn about ${t.name}`,
      color: t.color,
      order: defaultTopics.indexOf(t),
      createdAt: new Date(),
      updatedAt: new Date()
    }));
    await db.topics.bulkAdd(topics);

    // Initialize user progress
    const progress: UserProgress = {
      id: 'user-progress',
      questionsViewed: 0,
      notesCreated: 0,
      quizzesTaken: 0,
      correctAnswers: 0,
      totalAnswers: 0,
      streak: 0,
      lastActiveDate: new Date().toISOString().split('T')[0],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    await db.userProgress.add(progress);

    // Mark as initialized
    localStorage.setItem(DB_INIT_KEY, 'true');

    console.log('Database initialized with seed data');
  } catch (error) {
    console.error('Failed to initialize database:', error);
  }
}

export async function resetDatabase(): Promise<void> {
  await db.delete();
  localStorage.removeItem(DB_INIT_KEY);
  window.location.reload();
}
