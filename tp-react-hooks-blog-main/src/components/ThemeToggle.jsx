import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme, isDarkMode } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="btn theme-toggle"
      style={{
        backgroundColor: isDarkMode ? '#374151' : '#e5e7eb',
        color: isDarkMode ? '#f3f4f6' : '#1f2937',
        border: 'none',
        borderRadius: '50px',
        padding: '8px 16px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        transition: 'all 0.3s ease'
      }}
    >
      {isDarkMode ? (
        <>
          <span>☀️</span> Mode Clair
        </>
      ) : (
        <>
          <span>🌙</span> Mode Sombre
        </>
      )}
    </button>
  );
};

export default ThemeToggle;