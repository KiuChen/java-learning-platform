import { useState } from 'react';

interface GoalSettingProps {
  onGoalSet: (goal: { type: 'daily' | 'weekly'; target: number }) => void;
}

export function GoalSetting({ onGoalSet }: GoalSettingProps) {
  const [type, setType] = useState<'daily' | 'weekly'>('daily');
  const [target, setTarget] = useState(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGoalSet({ type, target });
  };

  return (
    <div className="goal-setting card">
      <h3>Set a Learning Goal</h3>
      <form onSubmit={handleSubmit} className="mt-md">
        <div className="form-group">
          <label>Goal Type</label>
          <select value={type} onChange={(e) => setType(e.target.value as 'daily' | 'weekly')}>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
          </select>
        </div>
        <div className="form-group mt-sm">
          <label>Target (questions)</label>
          <input
            type="number"
            min={1}
            max={100}
            value={target}
            onChange={(e) => setTarget(Number(e.target.value))}
          />
        </div>
        <button type="submit" className="btn-primary mt-md">
          Set Goal
        </button>
      </form>
    </div>
  );
}
