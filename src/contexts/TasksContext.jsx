import React, { createContext, useContext } from 'react';
import { useTasks } from '../hooks/useTasks';

const TasksContext = createContext();

export const TasksProvider = ({ children }) => {
  const tasksValue = useTasks();
  
  return (
    <TasksContext.Provider value={tasksValue}>
      {children}
    </TasksContext.Provider>
  );
};

export const useTasksContext = () => {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasksContext must be used within a TasksProvider');
  }
  return context;
};