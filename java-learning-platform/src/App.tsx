import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { QuestionsPage } from './pages/QuestionsPage';
import { QuestionDetailPage } from './pages/QuestionDetailPage';
import { NotesPage } from './pages/NotesPage';
import { NoteDetailPage } from './pages/NoteDetailPage';
import { QuizSetupPage } from './pages/QuizSetupPage';
import { QuizSessionPage } from './pages/QuizSessionPage';
import { QuizResultPage } from './pages/QuizResultPage';
import { QuizHistoryPage } from './pages/QuizHistoryPage';
import { ProgressPage } from './pages/ProgressPage';
import { TopicsPage } from './pages/TopicsPage';
import { TopicDetailPage } from './pages/TopicDetailPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<QuestionsPage />} />
          <Route path="questions" element={<QuestionsPage />} />
          <Route path="questions/:id" element={<QuestionDetailPage />} />
          <Route path="notes" element={<NotesPage />} />
          <Route path="notes/:id" element={<NoteDetailPage />} />
          <Route path="quiz" element={<QuizSetupPage />} />
          <Route path="quiz/session" element={<QuizSessionPage />} />
          <Route path="quiz/result/:id" element={<QuizResultPage />} />
          <Route path="quiz/history" element={<QuizHistoryPage />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="topics" element={<TopicsPage />} />
          <Route path="topics/:id" element={<TopicDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
