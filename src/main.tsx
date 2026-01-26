import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { AppRouter } from './routes'
import { useAppStore } from './store/useAppStore'
import './index.css'

const Root = () => {
  const { theme } = useAppStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <React.StrictMode>
      <AppRouter />
    </React.StrictMode>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(<Root />);
