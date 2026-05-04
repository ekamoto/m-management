import React, { useState } from 'react';
import { TaskCard, TaskStatus } from './components/TaskCard/TaskCard';

type Task = {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
};

const initialTasks: Task[] = [
  { id: 1, title: 'Criar frontend', description: 'Desenvolver a interface da aplicação com React e TypeScript', status: 'in-progress' },
  { id: 2, title: 'Criar endpoint de usuários', description: 'Implementar CRUD de usuários na API REST', status: 'pending' },
  { id: 3, title: 'Criar endpoint de autenticação', description: 'Implementar login e refresh token com JWT', status: 'pending' },
  { id: 4, title: 'Criar banco de dados', description: 'Modelar e configurar o banco de dados relacional', status: 'pending' },
  { id: 5, title: 'Criar testes automatizados', description: 'Escrever testes de componentes, hooks e services', status: 'pending' },
];

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const handleStatusChange = (id: number, status: TaskStatus) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status } : task))
    );
  };

  return (
    <div>
      <h1>m-management</h1>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          title={task.title}
          description={task.description}
          status={task.status}
          onStatusChange={(status) => handleStatusChange(task.id, status)}
        />
      ))}
    </div>
  );
}

export default App;
