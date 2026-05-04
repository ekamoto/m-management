import React from 'react';

export type TaskStatus = 'pending' | 'in-progress' | 'done';

export type TaskCardProps = {
  title: string;
  description: string;
  status: TaskStatus;
  onStatusChange?: (status: TaskStatus) => void;
};

const statusLabel: Record<TaskStatus, string> = {
  pending: 'Pendente',
  'in-progress': 'Em andamento',
  done: 'Concluído',
};

export const TaskCard: React.FC<TaskCardProps> = ({
  title,
  description,
  status,
  onStatusChange,
}) => {
  return (
    <div className="task-card">
      <h2>{title}</h2>
      <p>{description}</p>
      <span className="task-status">{statusLabel[status]}</span>
      {status !== 'done' && onStatusChange && (
        <button onClick={() => onStatusChange('done')}>
          Marcar como concluído
        </button>
      )}
    </div>
  );
};
