import { Link } from 'react-router-dom';
import type { Note } from '../types';

interface NoteCardProps {
  note: Note;
}

export function NoteCard({ note }: NoteCardProps) {
  return (
    <div className="card note-card">
      <div className="note-header">
        <h3 className="note-title">
          <Link to={`/notes/${note.id}`}>{note.title}</Link>
        </h3>
        {note.isFavorite && <span className="favorite">★</span>}
      </div>
      <p className="note-preview">
        {note.content.substring(0, 150)}
        {note.content.length > 150 ? '...' : ''}
      </p>
      {note.tags && note.tags.length > 0 && (
        <div className="tags mt-sm">
          {note.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      )}
      <div className="note-footer mt-sm">
        <span className="text-muted">
          {new Date(note.updatedAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
}
