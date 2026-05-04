import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TaskCard } from './TaskCard';

describe('TaskCard', () => {
  describe('renderização', () => {
    it('deve exibir o título da tarefa', () => {
      render(
        <TaskCard title="Criar frontend" description="Desenvolver a interface" status="pending" />
      );

      expect(screen.getByText('Criar frontend')).toBeInTheDocument();
    });

    it('deve exibir a descrição da tarefa', () => {
      render(
        <TaskCard title="Criar frontend" description="Desenvolver a interface" status="pending" />
      );

      expect(screen.getByText('Desenvolver a interface')).toBeInTheDocument();
    });

    it('deve exibir o status "Pendente" quando status é pending', () => {
      render(
        <TaskCard title="Criar frontend" description="Desenvolver a interface" status="pending" />
      );

      expect(screen.getByText('Pendente')).toBeInTheDocument();
    });

    it('deve exibir o status "Em andamento" quando status é in-progress', () => {
      render(
        <TaskCard title="Criar frontend" description="Desenvolver a interface" status="in-progress" />
      );

      expect(screen.getByText('Em andamento')).toBeInTheDocument();
    });

    it('deve exibir o status "Concluído" quando status é done', () => {
      render(
        <TaskCard title="Criar frontend" description="Desenvolver a interface" status="done" />
      );

      expect(screen.getByText('Concluído')).toBeInTheDocument();
    });

    it('não deve exibir o botão de concluir quando status é done', () => {
      render(
        <TaskCard title="Criar frontend" description="Desenvolver a interface" status="done" />
      );

      expect(screen.queryByRole('button', { name: /marcar como concluído/i })).not.toBeInTheDocument();
    });

    it('não deve exibir o botão de concluir quando onStatusChange não é informado', () => {
      render(
        <TaskCard title="Criar frontend" description="Desenvolver a interface" status="pending" />
      );

      expect(screen.queryByRole('button', { name: /marcar como concluído/i })).not.toBeInTheDocument();
    });
  });

  describe('interação', () => {
    it('deve chamar onStatusChange com "done" ao clicar em marcar como concluído', async () => {
      const onStatusChange = vi.fn();
      render(
        <TaskCard
          title="Criar frontend"
          description="Desenvolver a interface"
          status="pending"
          onStatusChange={onStatusChange}
        />
      );

      await userEvent.click(screen.getByRole('button', { name: /marcar como concluído/i }));

      expect(onStatusChange).toHaveBeenCalledWith('done');
    });

    it('deve exibir o botão de concluir quando status não é done e onStatusChange é informado', () => {
      render(
        <TaskCard
          title="Criar frontend"
          description="Desenvolver a interface"
          status="in-progress"
          onStatusChange={vi.fn()}
        />
      );

      expect(screen.getByRole('button', { name: /marcar como concluído/i })).toBeInTheDocument();
    });
  });
});
