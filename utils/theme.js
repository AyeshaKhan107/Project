import { createContext, useContext, useEffect, useState } from 'react';
const ThemeContext = createContext();
export function ThemeProvider({ children }){
  const [theme, setTheme] = useState('dark');
  useEffect(()=>{
    try {
      const t = localStorage.getItem('theme') || 'dark';
      setTheme(t);
      document.documentElement.setAttribute('data-theme', t);
    } catch(e){}
  },[]);
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('theme', next); } catch(e){}
    document.documentElement.setAttribute('data-theme', next);
  };
  return <ThemeContext.Provider value={{theme, toggle}}>{children}</ThemeContext.Provider>
}
export function useTheme(){ return useContext(ThemeContext); }
