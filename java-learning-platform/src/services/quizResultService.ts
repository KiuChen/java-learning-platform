import { db } from './db';
import type { QuizResult, Answer } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const QuizResultService = {
  async saveResult(
    quizId: string,
    answers: Answer[],
    timeSpent?: number
  ): Promise<QuizResult> {
    const score = answers.filter(a => a.isCorrect).length;
    const result: QuizResult = {
      id: uuidv4(),
      quizId,
      answers,
      score,
      totalQuestions: answers.length,
      completedAt: new Date(),
      timeSpent
    };

    await db.quizResults.add(result);
    return result;
  },

  async getResult(id: string): Promise<QuizResult | undefined> {
    return db.quizResults.get(id);
  },

  async getHistory(): Promise<QuizResult[]> {
    return db.quizResults.orderBy('completedAt').reverse().toArray();
  },

  async getByQuizId(quizId: string): Promise<QuizResult[]> {
    return db.quizResults.where('quizId').equals(quizId).toArray();
  },

  async getRecentResults(limit: number = 10): Promise<QuizResult[]> {
    return db.quizResults
      .orderBy('completedAt')
      .reverse()
      .limit(limit)
      .toArray();
  },

  async calculateAverageScore(): Promise<number> {
    const results = await db.quizResults.toArray();
    if (results.length === 0) return 0;

    const totalPercentage = results.reduce((sum, r) => {
      return sum + (r.score / r.totalQuestions) * 100;
    }, 0);

    return Math.round(totalPercentage / results.length);
  },

  async deleteResult(id: string): Promise<void> {
    await db.quizResults.delete(id);
  }
};
