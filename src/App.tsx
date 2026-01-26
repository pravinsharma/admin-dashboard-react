import { useAppStore } from './store/useAppStore'
import { Sun, Moon } from 'lucide-react'

function App() {
  const { theme, toggleTheme } = useAppStore();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground transition-colors duration-300">
      <h1 className="mb-4 text-4xl font-bold">Admin Dashboard</h1>
      <p className="mb-8 text-muted-foreground">Phase 1: Project Foundation Complete</p>
      
      <button
        onClick={toggleTheme}
        className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90 transition-colors"
      >
        {theme === 'light' ? (
          <>
            <Moon size={20} /> Dark Mode
          </>
        ) : (
          <>
            <Sun size={20} /> Light Mode
          </>
        )}
      </button>
    </div>
  )
}

export default App
