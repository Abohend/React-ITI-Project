import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface TodoState {
  [todoId: number]: boolean;
}

interface TodoContextType {
  todoStates: TodoState;
  toggleTodo: (todoId: number, currentState: boolean) => void;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todoStates, setTodoStates] = useState<TodoState>(() => {
    const stored = localStorage.getItem('todoStates');
    return stored ? JSON.parse(stored) : {};
  });

  useEffect(() => {
    localStorage.setItem('todoStates', JSON.stringify(todoStates));
  }, [todoStates]);

  const toggleTodo = (todoId: number, currentState: boolean) => {
    setTodoStates(prev => ({
      ...prev,
      [todoId]: !currentState
    }));
  };

  return (
    <TodoContext.Provider value={{ todoStates, toggleTodo }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodoState() {
  const context = useContext(TodoContext);
  if (context === undefined) {
    throw new Error('useTodoState must be used within a TodoProvider');
  }
  return context;
}
