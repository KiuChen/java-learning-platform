import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { useTranslation } from 'react-i18next';
import { NoteService } from '../services/noteService';
import { NoteCard } from '../components/NoteCard';
import { NoteEditor } from '../components/NoteEditor';
import { ProgressService } from '../services/progressService';

export function NotesPage() {
  const { t } = useTranslation();
  const [showEditor, setShowEditor] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  const notes = useLiveQuery(async () => {
    let result = await NoteService.getAll();
    if (searchQuery) {
      result = await NoteService.search(searchQuery);
    }
    if (selectedTag) {
      result = result.filter(n => n.tags?.includes(selectedTag));
    }
    return result;
  }, [searchQuery, selectedTag]);

  const allTags = useLiveQuery(() => NoteService.getAllTags());

  const handleSave = async (data: { title: string; content: string; tags: string[]; isFavorite: boolean }) => {
    await NoteService.create(data);
    ProgressService.incrementNotesCreated();
    ProgressService.updateStreak();
    setShowEditor(false);
  };

  if (showEditor) {
    return (
      <div className="notes-page">
        <h1>{t('notes.createNote')}</h1>
        <NoteEditor
          onSave={handleSave}
          onCancel={() => setShowEditor(false)}
        />
      </div>
    );
  }

  return (
    <div className="notes-page">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1>{t('notes.title')}</h1>
          <p className="text-muted">{t('notes.subtitle')}</p>
        </div>
        <button className="btn-primary" onClick={() => setShowEditor(true)}>
          + {t('notes.newNote')}
        </button>
      </div>

      <div className="search-bar mt-lg">
        <input
          type="text"
          placeholder={t('notes.searchPlaceholder')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {allTags && allTags.length > 0 && (
        <div className="tag-filter mt-md">
          <div className="flex gap-sm" style={{ flexWrap: 'wrap' }}>
            <button
              className={`tag ${!selectedTag ? 'active' : ''}`}
              onClick={() => setSelectedTag('')}
              style={{ cursor: 'pointer', border: selectedTag ? 'none' : '2px solid var(--color-primary)' }}
            >
              {t('common.all')}
            </button>
            {allTags.map(tag => (
              <button
                key={tag}
                className={`tag ${selectedTag === tag ? 'active' : ''}`}
                onClick={() => setSelectedTag(tag)}
                style={{ cursor: 'pointer', border: selectedTag === tag ? '2px solid var(--color-primary)' : 'none' }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {!notes || notes.length === 0 ? (
        <div className="empty-state mt-lg">
          <p>{t('notes.noNotes')}</p>
          <button className="btn-primary mt-md" onClick={() => setShowEditor(true)}>
            + {t('notes.createNote')}
          </button>
        </div>
      ) : (
        <div className="grid grid-2 mt-lg">
          {notes.map(note => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      )}
    </div>
  );
}
