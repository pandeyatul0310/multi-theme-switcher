import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Navigation } from '../Navigation/Navigation';
import { ThemeType } from '../../types';
import styles from './Header.module.css';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const { currentTheme, switchTheme } = useTheme();

  const handleThemeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    switchTheme(event.target.value as ThemeType);
  };

  return (
    <header className={`${styles.header} ${styles[currentTheme]} theme-transition`}>
      <div className={styles.headerContent}>
        <div className={styles.logo}>
          <h1>ThemeStore</h1>
        </div>
        
        <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />

        <div className={styles.themeSelector}>
          <select 
            value={currentTheme} 
            onChange={handleThemeChange}
            className={styles.themeDropdown}
            aria-label="Select theme"
          >
            <option value="theme1">Theme 1 - Minimal</option>
            <option value="theme2">Theme 2 - Dark Pro</option>
            <option value="theme3">Theme 3 - Colorful</option>
          </select>
        </div>
      </div>
    </header>
  );
};