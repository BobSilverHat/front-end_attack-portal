import { Sun, Moon } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import Brackets from './ui/brackets';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative glass glass-hover border-accent/20 p-2 transition-all duration-300 text-accent-light"
      data-testid="button-theme-toggle"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <Brackets />
      {theme === 'dark' ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  );
}
