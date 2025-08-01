import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ThemeType, ThemeContextType } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [storedTheme, setStoredTheme] = useLocalStorage<ThemeType>('selectedTheme', 'theme1');
  const [currentTheme, setCurrentTheme] = useState<ThemeType>(storedTheme);

  const switchTheme = (theme: ThemeType) => {
    setCurrentTheme(theme);
    setStoredTheme(theme);
  };

  useEffect(() => {
    setCurrentTheme(storedTheme);
  }, [storedTheme]);

  return (
    <ThemeContext.Provider value={{ currentTheme, switchTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};