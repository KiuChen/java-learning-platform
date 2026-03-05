import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { QuizService } from '../services/quizService';
import { QuestionService } from '../services/questionService';
import { QuizResultService } from '../services/quizResultService';
import { ProgressService } from '../services/progressService';
import type { Question, Answer } from '../types';

export function QuizSessionPage() {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const startTimeRef = useRef<number | null>(null);

  const quizId = location.state?.quizId as string;

  useEffect(() => {
    if (!quizId) {
      navigate('/quiz');
      return;
    }

    // Initialize start time on first render
    if (startTimeRef.current === null) {
      startTimeRef.current = Date.now();
    }

    QuizService.getQuiz(quizId).then(async quiz => {
      if (!quiz) {
        navigate('/quiz');
        return;
      }

      const questionPromises = quiz.questionIds.map(id => QuestionService.getById(id));
      const loadedQuestions = (await Promise.all(questionPromises)).filter(Boolean) as Question[];
      setQuestions(loadedQuestions);
    });
  }, [quizId, navigate]);

  const currentQuestion = questions[currentIndex];

  const handleSubmitAnswer = () => {
    if (!selectedAnswer || !currentQuestion) return;

    const isCorrect = selectedAnswer === currentQuestion.answer;

    const answer: Answer = {
      questionId: currentQuestion.id,
      selectedAnswer,
      isCorrect
    };

    setAnswers([...answers, answer]);
    setShowFeedback(true);
  };

  const handleNext = async () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer('');
      setShowFeedback(false);
    } else {
      // Quiz complete
      const timeSpent = Math.floor((Date.now() - (startTimeRef.current || Date.now())) / 1000);
      const result = await QuizResultService.saveResult(quizId, answers, timeSpent);
      await ProgressService.recordQuizResult(
        answers.filter(a => a.isCorrect).length,
        answers.length
      );
      await ProgressService.updateStreak();
      navigate(`/quiz/result/${result.id}`);
    }
  };

  if (questions.length === 0) {
    return <div className="loading">{t('common.loading')}</div>;
  }

  return (
    <div className="quiz-session-page">
      <div className="quiz-progress">
        <span>{t('quiz.question')} {currentIndex + 1} {t('quiz.of')} {questions.length}</span>
        <span>{t('quiz.score')}: {answers.filter(a => a.isCorrect).length}/{answers.length}</span>
      </div>

      <div className="card mt-md">
        <div className="question-meta mb-md">
          <span className={`tag tag-${currentQuestion.difficulty}`}>
            {t(`questions.${currentQuestion.difficulty}`)}
          </span>
          <span className="category">{currentQuestion.category}</span>
        </div>

        <h3 className="question-text">{currentQuestion.question}</h3>

        {!showFeedback ? (
          <div className="options mt-lg">
            <p className="text-muted mb-sm">{t('questions.options')}:</p>
            {currentQuestion.options ? (
              currentQuestion.options.map((option, index) => (
                <label key={index} className="option-item">
                  <input
                    type="radio"
                    name="answer"
                    value={option}
                    checked={selectedAnswer === option}
                    onChange={(e) => setSelectedAnswer(e.target.value)}
                  />
                  <span className="ml-sm">{option}</span>
                </label>
              ))
            ) : (
              <input
                type="text"
                placeholder={t('questions.answer')}
                value={selectedAnswer}
                onChange={(e) => setSelectedAnswer(e.target.value)}
              />
            )}
          </div>
        ) : (
          <div className="feedback mt-lg">
            <div className={`feedback-message ${answers[answers.length - 1]?.isCorrect ? 'correct' : 'incorrect'}`}>
              {answers[answers.length - 1]?.isCorrect ? '✓ ' + t('quiz.correct') : '✗ ' + t('quiz.incorrect')}
            </div>
            <div className="answer-explanation mt-md">
              <p><strong>{t('quiz.correctAnswer')}:</strong></p>
              <p>{currentQuestion.answer}</p>
            </div>
          </div>
        )}

        <div className="form-actions mt-lg">
          {!showFeedback ? (
            <button
              className="btn-primary"
              onClick={handleSubmitAnswer}
              disabled={!selectedAnswer}
            >
              {t('quiz.submitAnswer')}
            </button>
          ) : (
            <button className="btn-primary" onClick={handleNext}>
              {currentIndex < questions.length - 1 ? t('quiz.nextQuestion') : t('quiz.finishQuiz')}
            </button>
          )}
          <button className="btn-outline" onClick={() => navigate('/quiz')}>
            {t('quiz.quitQuiz')}
          </button>
        </div>
      </div>
    </div>
  );
}
