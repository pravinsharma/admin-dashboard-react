import { Sun, Moon, Search, Bell, User } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { Input } from './ui/Input';
import { Button } from './ui/Button';

export function Navbar() {
  const { theme, toggleTheme } = useAppStore();

  return (
    <header className="flex h-14 items-center border-b bg-card px-4 gap-4">
      <div className="flex-1">
        <div className="relative max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
             type="search" 
             placeholder="Search..." 
             className="pl-8 bg-background"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={toggleTheme}>
          {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
        </Button>
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
        </Button>
        <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
          <User className="h-5 w-5" />
        </div>
      </div>
    </header>
  );
}
