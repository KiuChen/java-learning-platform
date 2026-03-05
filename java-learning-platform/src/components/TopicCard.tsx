import { Link } from 'react-router-dom';
import type { Topic } from '../types';

interface TopicCardProps {
  topic: Topic;
}

export function TopicCard({ topic }: TopicCardProps) {
  return (
    <div className="card topic-card" style={{ borderLeftColor: topic.color, borderLeftWidth: '4px' }}>
      <h3>
        <Link to={`/topics/${topic.id}`}>{topic.name}</Link>
      </h3>
      {topic.description && <p className="text-muted mt-sm">{topic.description}</p>}
    </div>
  );
}
