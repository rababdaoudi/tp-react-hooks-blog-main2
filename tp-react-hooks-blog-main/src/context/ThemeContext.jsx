import React, { createContext, useContext, useState, useEffect } from 'react';

// Créer le Context
const ThemeContext = createContext();

// Hook personnalisé pour utiliser le theme
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

// Provider component
export const ThemeProvider = ({ children }) => {
  // Lire le thème sauvegardé dans localStorage ou 'light' par défaut
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('blog-theme');
    return savedTheme || 'light';
  });

  // Sauvegarder le thème dans localStorage quand il change
  useEffect(() => {
    localStorage.setItem('blog-theme', theme);
    // Appliquer la classe au body pour les styles CSS
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [theme]);

  // Fonction pour basculer entre les thèmes
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const value = {
    theme,
    toggleTheme,
    isDarkMode: theme === 'dark'
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};