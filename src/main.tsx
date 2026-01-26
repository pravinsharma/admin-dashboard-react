import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { AppRouter } from './routes'
import { useAppStore } from './store/useAppStore'
import { QueryProvider } from './providers/QueryProvider'
import { Toaster } from 'sonner'
import './index.css'
import './i18n/config';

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
      <QueryProvider>
        <AppRouter />
        <Toaster position="top-right" richColors />
      </QueryProvider>
    </React.StrictMode>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(<Root />);
