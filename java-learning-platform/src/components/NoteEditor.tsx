import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Note } from '../types';

interface NoteEditorProps {
  note?: Note;
  onSave: (data: { title: string; content: string; tags: string[]; isFavorite: boolean }) => void;
  onCancel: () => void;
}

export function NoteEditor({ note, onSave, onCancel }: NoteEditorProps) {
  const { t } = useTranslation();
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [tagInput, setTagInput] = useState(note?.tags?.join(', ') || '');
  const [isFavorite, setIsFavorite] = useState(note?.isFavorite || false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tags = tagInput
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);
    onSave({ title, content, tags, isFavorite });
  };

  return (
    <form onSubmit={handleSubmit} className="note-editor">
      <div className="form-group">
        <label htmlFor="title">{t('notes.titlePlaceholder')}</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={t('notes.titlePlaceholder')}
          required
        />
      </div>

      <div className="form-group mt-md">
        <label htmlFor="content">{t('notes.contentPlaceholder')}</label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={t('notes.contentPlaceholder')}
          rows={10}
          required
        />
      </div>

      <div className="form-group mt-md">
        <label htmlFor="tags">{t('notes.tagsPlaceholder')}</label>
        <input
          id="tags"
          type="text"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          placeholder={t('notes.tagsPlaceholder')}
        />
      </div>

      <div className="form-group mt-md">
        <label>
          <input
            type="checkbox"
            checked={isFavorite}
            onChange={(e) => setIsFavorite(e.target.checked)}
          />
          <span className="ml-sm">{t('notes.markFavorite')}</span>
        </label>
      </div>

      <div className="form-actions mt-lg">
        <button type="submit" className="btn-primary">{t('common.save')}</button>
        <button type="button" className="btn-outline" onClick={onCancel}>
          {t('common.cancel')}
        </button>
      </div>
    </form>
  );
}
