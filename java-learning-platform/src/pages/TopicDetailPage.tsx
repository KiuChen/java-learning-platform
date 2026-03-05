import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLiveQuery } from 'dexie-react-hooks';
import { TopicService } from '../services/topicService';
import { NoteService } from '../services/noteService';
import type { Topic } from '../types';

export function TopicDetailPage() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [topic, setTopic] = useState<Topic | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editColor, setEditColor] = useState('#4a90d9');

  const notes = useLiveQuery(() => id ? NoteService.getByTopic(id) : Promise.resolve([]), [id]);

  useEffect(() => {
    if (id) {
      TopicService.getById(id).then(t => {
        if (t) {
          setTopic(t);
          setEditName(t.name);
          setEditDescription(t.description || '');
          setEditColor(t.color || '#4a90d9');
        } else {
          navigate('/topics');
        }
      });
    }
  }, [id, navigate]);

  const handleUpdate = async () => {
    if (!id || !editName.trim()) return;
    await TopicService.update(id, {
      name: editName.trim(),
      description: editDescription.trim() || undefined,
      color: editColor
    });
    const updated = await TopicService.getById(id);
    setTopic(updated || null);
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (!id) return;
    if (confirm(t('topics.deleteConfirm'))) {
      await TopicService.delete(id);
      navigate('/topics');
    }
  };

  if (!topic) {
    return <div className="loading">{t('common.loading')}</div>;
  }

  return (
    <div className="topic-detail-page">
      <Link to="/topics" className="back-link">← {t('common.back')}</Link>

      <div className="card mt-md" style={{ borderLeftColor: topic.color, borderLeftWidth: '4px' }}>
        {isEditing ? (
          <div className="topic-edit-form">
            <div className="form-group">
              <label>{t('topics.topicName')}</label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
            </div>
            <div className="form-group mt-sm">
              <label>{t('topics.description')}</label>
              <input
                type="text"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
              />
            </div>
            <div className="form-group mt-sm">
              <label>{t('topics.color')}</label>
              <input
                type="color"
                value={editColor}
                onChange={(e) => setEditColor(e.target.value)}
              />
            </div>
            <div className="form-actions mt-md">
              <button className="btn-primary" onClick={handleUpdate}>{t('common.save')}</button>
              <button className="btn-outline" onClick={() => setIsEditing(false)}>{t('common.cancel')}</button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center">
              <h2>{topic.name}</h2>
              <div className="flex gap-sm">
                <button className="btn-outline" onClick={() => setIsEditing(true)}>{t('common.edit')}</button>
                <button className="btn-danger" onClick={handleDelete}>{t('common.delete')}</button>
              </div>
            </div>
            {topic.description && <p className="text-muted mt-sm">{topic.description}</p>}
          </>
        )}
      </div>

      <div className="mt-lg">
        <h3>{t('topics.notesInTopic')}</h3>
        {notes && notes.length > 0 ? (
          <div className="grid grid-2 mt-md">
            {notes.map(note => (
              <div key={note.id} className="card">
                <Link to={`/notes/${note.id}`}>
                  <h4>{note.title}</h4>
                </Link>
                <p className="text-muted mt-sm">
                  {note.content.substring(0, 100)}...
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted mt-md">{t('topics.noNotesInTopic')}</p>
        )}
      </div>
    </div>
  );
}
