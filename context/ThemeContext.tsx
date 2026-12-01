
'use client'

import {
  createContext,
  MouseEventHandler,
  useContext,
  useEffect,
  useState
} from "react";

type ThemeContextProps = {
  isDark: boolean;
  toggleTheme: MouseEventHandler<HTMLButtonElement>;
};

const ThemeContext = createContext<ThemeContextProps | null>(null);

export const ThemeProvider = ({
  children
}: {
  children: React.ReactNode;
}) => {

  const [isDark, setIsDark] = useState<boolean>(false);
  const [mounted, setMounted] = useState(false);

  // Read saved theme after mounting
  useEffect(() => {
    const stored = localStorage.getItem('d-bug-theme');

    if (stored) {
      setIsDark(stored === 'dark');
    } else {
      setIsDark(
        window.matchMedia('(prefers-color-scheme: dark)').matches
      );
    }

    setMounted(true);
  }, []);

  // Apply theme
  useEffect(() => {
    if (!mounted) return;

    const theme = isDark ? 'dark' : 'light';

    localStorage.setItem('d-bug-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', isDark);

  }, [isDark, mounted]);

  const toggleTheme: MouseEventHandler<HTMLButtonElement> = () => {
    setIsDark(prev => !prev);
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
};
