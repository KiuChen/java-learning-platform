import { useTranslation } from 'react-i18next';
import type { Difficulty } from '../types';

interface QuestionFilterProps {
  categories: string[];
  selectedCategory: string;
  selectedDifficulty: Difficulty | '';
  onCategoryChange: (category: string) => void;
  onDifficultyChange: (difficulty: Difficulty | '') => void;
}

export function QuestionFilter({
  categories,
  selectedCategory,
  selectedDifficulty,
  onCategoryChange,
  onDifficultyChange
}: QuestionFilterProps) {
  const { t } = useTranslation();

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label>{t('questions.category')}:</label>
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="">{t('questions.allCategories')}</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>{t('questions.difficulty')}:</label>
        <select
          value={selectedDifficulty}
          onChange={(e) => onDifficultyChange(e.target.value as Difficulty | '')}
        >
          <option value="">{t('questions.allLevels')}</option>
          <option value="easy">{t('questions.easy')}</option>
          <option value="medium">{t('questions.medium')}</option>
          <option value="hard">{t('questions.hard')}</option>
        </select>
      </div>
    </div>
  );
}
