import { db } from './db';
import type { UserProgress } from '../types';

const PROGRESS_ID = 'user-progress';

export const ProgressService = {
  async getProgress(): Promise<UserProgress | undefined> {
    return db.userProgress.get(PROGRESS_ID);
  },

  async initializeProgress(): Promise<void> {
    const existing = await db.userProgress.get(PROGRESS_ID);
    if (!existing) {
      const now = new Date();
      await db.userProgress.add({
        id: PROGRESS_ID,
        questionsViewed: 0,
        notesCreated: 0,
        quizzesTaken: 0,
        correctAnswers: 0,
        totalAnswers: 0,
        streak: 0,
        lastActiveDate: now.toISOString().split('T')[0],
        createdAt: now,
        updatedAt: now
      });
    }
  },

  async incrementQuestionsViewed(): Promise<void> {
    const progress = await this.getProgress();
    if (progress) {
      await this.updateProgress({
        questionsViewed: progress.questionsViewed + 1
      });
    }
  },

  async incrementNotesCreated(): Promise<void> {
    const progress = await this.getProgress();
    if (progress) {
      await this.updateProgress({
        notesCreated: progress.notesCreated + 1
      });
    }
  },

  async recordQuizResult(score: number, totalQuestions: number): Promise<void> {
    const progress = await this.getProgress();
    if (progress) {
      await this.updateProgress({
        quizzesTaken: progress.quizzesTaken + 1,
        correctAnswers: progress.correctAnswers + score,
        totalAnswers: progress.totalAnswers + totalQuestions
      });
    }
  },

  async updateProgress(updates: Partial<Omit<UserProgress, 'id' | 'createdAt'>>): Promise<void> {
    const progress = await this.getProgress();
    if (progress) {
      await db.userProgress.update(PROGRESS_ID, {
        ...updates,
        updatedAt: new Date()
      });
    }
  },

  async updateStreak(): Promise<number> {
    const progress = await this.getProgress();
    if (!progress) return 0;

    const today = new Date().toISOString().split('T')[0];
    const lastActive = progress.lastActiveDate;

    if (lastActive === today) {
      return progress.streak;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    let newStreak = progress.streak;
    if (lastActive === yesterdayStr) {
      newStreak = progress.streak + 1;
    } else if (lastActive !== today) {
      newStreak = 1;
    }

    await this.updateProgress({
      streak: newStreak,
      lastActiveDate: today
    });

    return newStreak;
  },

  async getStats(): Promise<{
    questionsViewed: number;
    notesCreated: number;
    quizzesTaken: number;
    correctAnswers: number;
    totalAnswers: number;
    streak: number;
    averageScore: number;
  }> {
    const progress = await this.getProgress();
    if (!progress) {
      return {
        questionsViewed: 0,
        notesCreated: 0,
        quizzesTaken: 0,
        correctAnswers: 0,
        totalAnswers: 0,
        streak: 0,
        averageScore: 0
      };
    }

    const averageScore = progress.totalAnswers > 0
      ? Math.round((progress.correctAnswers / progress.totalAnswers) * 100)
      : 0;

    return {
      questionsViewed: progress.questionsViewed,
      notesCreated: progress.notesCreated,
      quizzesTaken: progress.quizzesTaken,
      correctAnswers: progress.correctAnswers,
      totalAnswers: progress.totalAnswers,
      streak: progress.streak,
      averageScore
    };
  }
};
