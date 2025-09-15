import React, { createContext, useContext } from 'react';
import useTreeProgress from '../hooks/useTreeProgress';

const TreeProgressContext = createContext();

export const TreeProgressProvider = ({ children }) => {
  const treeProgressValue = useTreeProgress();
  
  return (
    <TreeProgressContext.Provider value={treeProgressValue}>
      {children}
    </TreeProgressContext.Provider>
  );
};

export const useTreeProgressContext = () => {
  const context = useContext(TreeProgressContext);
  if (!context) {
    throw new Error('useTreeProgressContext must be used within a TreeProgressProvider');
  }
  return context;
};