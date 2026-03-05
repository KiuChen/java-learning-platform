import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { useTranslation } from 'react-i18next';
import { TopicService } from '../services/topicService';
import { TopicCard } from '../components/TopicCard';

export function TopicsPage() {
  const { t } = useTranslation();
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState('#4a90d9');

  const topics = useLiveQuery(() => TopicService.getAll());

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    await TopicService.create({
      name: name.trim(),
      description: description.trim() || undefined,
      color,
      order: topics?.length || 0
    });

    setName('');
    setDescription('');
    setShowForm(false);
  };

  return (
    <div className="topics-page">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1>{t('topics.title')}</h1>
          <p className="text-muted">{t('topics.subtitle')}</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? t('common.cancel') : '+ ' + t('topics.newTopic')}
        </button>
      </div>

      {showForm && (
        <div className="card mt-lg">
          <h3>{t('topics.createTopic')}</h3>
          <form onSubmit={handleCreate} className="mt-md">
            <div className="form-group">
              <label>{t('topics.topicName')}</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('topics.topicNamePlaceholder')}
                required
              />
            </div>
            <div className="form-group mt-sm">
              <label>{t('topics.description')}</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t('topics.descriptionPlaceholder')}
              />
            </div>
            <div className="form-group mt-sm">
              <label>{t('topics.color')}</label>
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
              />
            </div>
            <button type="submit" className="btn-primary mt-md">
              {t('topics.createTopic')}
            </button>
          </form>
        </div>
      )}

      {!topics || topics.length === 0 ? (
        <div className="empty-state mt-lg">
          <p>{t('topics.noTopics')}</p>
        </div>
      ) : (
        <div className="grid grid-3 mt-lg">
          {topics.map(topic => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      )}
    </div>
  );
}
