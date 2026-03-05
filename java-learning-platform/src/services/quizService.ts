import { db } from './db';
import type { Quiz, Difficulty } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { QuestionService } from './questionService';

export interface QuizConfig {
  category?: string;
  difficulty?: Difficulty;
  questionCount: number;
}

export const QuizService = {
  async createQuiz(config: QuizConfig): Promise<Quiz> {
    const questions = await QuestionService.getRandomQuestions(
      config.questionCount,
      config.category,
      config.difficulty
    );

    const quiz: Quiz = {
      id: uuidv4(),
      title: `${config.category || 'Mixed'} Quiz`,
      description: `${config.questionCount} questions`,
      questionIds: questions.map(q => q.id),
      category: config.category,
      difficulty: config.difficulty,
      createdAt: new Date()
    };

    await db.quizzes.add(quiz);
    return quiz;
  },

  async getQuiz(id: string): Promise<Quiz | undefined> {
    return db.quizzes.get(id);
  },

  async getAllQuizzes(): Promise<Quiz[]> {
    return db.quizzes.orderBy('createdAt').reverse().toArray();
  },

  async deleteQuiz(id: string): Promise<void> {
    await db.quizzes.delete(id);
  }
};
