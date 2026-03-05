import Dexie, { type Table } from 'dexie';
import type { Question, Note, Quiz, QuizResult, Topic, UserProgress } from '../types';

export class LearningDatabase extends Dexie {
  questions!: Table<Question, string>;
  notes!: Table<Note, string>;
  quizzes!: Table<Quiz, string>;
  quizResults!: Table<QuizResult, string>;
  topics!: Table<Topic, string>;
  userProgress!: Table<UserProgress, string>;

  constructor() {
    super('java-learning-platform');

    this.version(1).stores({
      questions: 'id, category, difficulty, createdAt',
      notes: 'id, title, *tags, topicId, createdAt',
      quizzes: 'id, category, difficulty, createdAt',
      quizResults: 'id, quizId, completedAt',
      topics: 'id, name, order',
      userProgress: 'id'
    });
  }
}

export const db = new LearningDatabase();
