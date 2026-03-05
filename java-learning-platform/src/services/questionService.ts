import { db } from './db';
import type { Question, Difficulty } from '../types';

export const QuestionService = {
  async getAll(): Promise<Question[]> {
    return db.questions.toArray();
  },

  async getById(id: string): Promise<Question | undefined> {
    return db.questions.get(id);
  },

  async getByCategory(category: string): Promise<Question[]> {
    return db.questions.where('category').equals(category).toArray();
  },

  async getByDifficulty(difficulty: Difficulty): Promise<Question[]> {
    return db.questions.where('difficulty').equals(difficulty).toArray();
  },

  async filter(category?: string, difficulty?: Difficulty): Promise<Question[]> {
    const query = db.questions.toCollection();

    if (category || difficulty) {
      const allQuestions = await query.toArray();
      return allQuestions.filter(q => {
        if (category && q.category !== category) return false;
        if (difficulty && q.difficulty !== difficulty) return false;
        return true;
      });
    }

    return query.toArray();
  },

  async getRandomQuestions(count: number, category?: string, difficulty?: Difficulty): Promise<Question[]> {
    const questions = await this.filter(category, difficulty);

    // Shuffle array
    for (let i = questions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [questions[i], questions[j]] = [questions[j], questions[i]];
    }

    return questions.slice(0, count);
  },

  async getCategories(): Promise<string[]> {
    const questions = await db.questions.toArray();
    const categories = new Set(questions.map(q => q.category));
    return Array.from(categories);
  },

  async getCategoryCounts(): Promise<Record<string, number>> {
    const questions = await db.questions.toArray();
    const counts: Record<string, number> = {};
    questions.forEach(q => {
      counts[q.category] = (counts[q.category] || 0) + 1;
    });
    return counts;
  },

  async getRelatedQuestions(questionId: string): Promise<Question[]> {
    const question = await this.getById(questionId);
    if (!question) return [];

    const allQuestions = await this.getAll();

    // 收集需要匹配的关键词
    const keywords: string[] = [];

    // 1. 使用问题中显式定义的关联关键词
    if (question.relatedKeywords && question.relatedKeywords.length > 0) {
      keywords.push(...question.relatedKeywords);
    }

    // 2. 从答案中提取 @开头的注解关键词
    const answerMatches = question.answer.match(/@[A-Za-z@]+/g);
    if (answerMatches) {
      keywords.push(...answerMatches);
    }

    // 3. 如果没有关键词，从答案中提取关键概念（英文单词）
    if (keywords.length === 0) {
      const conceptMatches = question.answer.match(/[A-Z][a-z]+[A-Z]?[a-z]*/g);
      if (conceptMatches) {
        keywords.push(...conceptMatches);
      }
    }

    // 查找相关问题
    const relatedQuestions = allQuestions.filter(q => {
      if (q.id === questionId) return false;

      // 检查问题标题是否包含关键词
      for (const keyword of keywords) {
        const cleanKeyword = keyword.replace(/^@/, '');
        if (q.question.includes(cleanKeyword) || q.answer.includes(cleanKeyword)) {
          return true;
        }
      }

      // 检查标签是否匹配
      if (q.tags && question.tags) {
        for (const tag of question.tags) {
          if (q.tags.includes(tag)) {
            return true;
          }
        }
      }

      return false;
    });

    // 返回最多5个相关问题
    return relatedQuestions.slice(0, 5);
  }
};
