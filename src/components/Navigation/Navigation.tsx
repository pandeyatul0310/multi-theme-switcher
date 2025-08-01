import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import styles from './Navigation.module.css';

interface NavigationProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentPage, setCurrentPage }) => {
  const { currentTheme } = useTheme();

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className={`${styles.navigation} ${styles[currentTheme]}`}>
      {navItems.map((item) => (
        <button
          key={item.id}
          className={`${styles.navLink} ${currentPage === item.id ? styles.active : ''}`}
          onClick={() => setCurrentPage(item.id)}
          aria-current={currentPage === item.id ? 'page' : undefined}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
};