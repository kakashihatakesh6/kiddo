import React, { createContext, useContext, useState } from 'react';

export type PlushType = 'zeezee' | 'guffy' | null;

interface AppContextProps {
  selectedPlush: PlushType;
  setSelectedPlush: (plush: PlushType) => void;
  hasToy: boolean | null;
  setHasToy: (has: boolean | null) => void;
  resetState: () => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedPlush, setSelectedPlush] = useState<PlushType>(null);
  const [hasToy, setHasToy] = useState<boolean | null>(null);

  const resetState = () => {
    setSelectedPlush(null);
    setHasToy(null);
  };

  return (
    <AppContext.Provider
      value={{
        selectedPlush,
        setSelectedPlush,
        hasToy,
        setHasToy,
        resetState,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppProvider');
  }
  return context;
};
