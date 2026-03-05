export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: string;
  category: string;
  difficulty: Difficulty;
  question: string;
  answer: string;
  options?: string[];
  tags?: string[];
  relatedKeywords?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  tags?: string[];
  topicId?: string;
  isFavorite: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Quiz {
  id: string;
  title: string;
  description?: string;
  questionIds: string[];
  category?: string;
  difficulty?: Difficulty;
  createdAt: Date;
}

export interface Answer {
  questionId: string;
  selectedAnswer: string;
  isCorrect: boolean;
}

export interface QuizResult {
  id: string;
  quizId: string;
  answers: Answer[];
  score: number;
  totalQuestions: number;
  completedAt: Date;
  timeSpent?: number;
}

export interface Topic {
  id: string;
  name: string;
  description?: string;
  order?: number;
  icon?: string;
  color?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Goal {
  id: string;
  type: 'daily' | 'weekly';
  target: number;
  current: number;
  startDate: Date;
  endDate: Date;
}

export interface UserProgress {
  id: string;
  questionsViewed: number;
  notesCreated: number;
  quizzesTaken: number;
  correctAnswers: number;
  totalAnswers: number;
  streak: number;
  lastActiveDate: string;
  goals?: Goal[];
  createdAt: Date;
  updatedAt: Date;
}
