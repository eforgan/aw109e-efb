import { Moon, Sun } from 'lucide-react';

const ThemeToggle = ({ theme, toggleTheme }) => {
  return (
    <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
      {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
      <span style={{ marginLeft: '8px' }}>{theme === 'dark' ? 'Modo Día' : 'Modo Noche'}</span>
    </button>
  );
};

export default ThemeToggle;
