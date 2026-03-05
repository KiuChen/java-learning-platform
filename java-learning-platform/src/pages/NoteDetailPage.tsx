import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { NoteService } from '../services/noteService';
import { NoteEditor } from '../components/NoteEditor';
import type { Note } from '../types';

export function NoteDetailPage() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [note, setNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (id) {
      NoteService.getById(id).then(n => {
        if (n) {
          setNote(n);
        } else {
          navigate('/notes');
        }
      });
    }
  }, [id, navigate]);

  const handleSave = async (data: { title: string; content: string; tags: string[]; isFavorite: boolean }) => {
    if (id) {
      await NoteService.update(id, data);
      const updated = await NoteService.getById(id);
      setNote(updated || null);
      setIsEditing(false);
    }
  };

  const handleDelete = async () => {
    if (id && confirm(t('notes.deleteConfirm'))) {
      await NoteService.delete(id);
      navigate('/notes');
    }
  };

  const handleToggleFavorite = async () => {
    if (id) {
      await NoteService.toggleFavorite(id);
      const updated = await NoteService.getById(id);
      setNote(updated || null);
    }
  };

  if (!note) {
    return <div className="loading">{t('common.loading')}</div>;
  }

  if (isEditing) {
    return (
      <div className="note-detail-page">
        <h1>{t('notes.editNote')}</h1>
        <NoteEditor
          note={note}
          onSave={handleSave}
          onCancel={() => setIsEditing(false)}
        />
      </div>
    );
  }

  return (
    <div className="note-detail-page">
      <Link to="/notes" className="back-link">← {t('common.back')}</Link>

      <div className="card mt-md">
        <div className="note-header flex justify-between items-center">
          <h2>{note.title}</h2>
          <div className="flex gap-sm">
            <button className="btn-outline" onClick={handleToggleFavorite}>
              {note.isFavorite ? '★ ' + t('common.unfavorite') : '☆ ' + t('common.favorite')}
            </button>
            <button className="btn-outline" onClick={() => setIsEditing(true)}>
              {t('common.edit')}
            </button>
            <button className="btn-danger" onClick={handleDelete}>
              {t('common.delete')}
            </button>
          </div>
        </div>

        <div className="note-content mt-lg">
          {note.content.split('\n').map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        {note.tags && note.tags.length > 0 && (
          <div className="tags mt-lg">
            {note.tags.map(tag => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        )}

        <div className="note-meta mt-lg text-muted">
          <p>{t('notes.created')}: {new Date(note.createdAt).toLocaleString()}</p>
          <p>{t('notes.updated')}: {new Date(note.updatedAt).toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}
