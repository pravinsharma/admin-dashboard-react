import { Sun, Moon, Search, Bell, LogOut, Settings } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useAuthStore } from '../store/useAuthStore';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { useNavigate } from 'react-router-dom';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Navbar() {
  const { theme, toggleTheme } = useAppStore();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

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
        <LanguageSwitcher />
        <Button variant="ghost" size="icon" onClick={() => navigate('/settings')}>
          <Settings className="h-5 w-5" />
        </Button>
        
        <div className="flex items-center gap-2 ml-2 border-l pl-4">
          <div className="flex flex-col items-end mr-1">
            <span className="text-xs font-semibold">{user?.name}</span>
            <span className="text-[10px] text-muted-foreground uppercase">{user?.role}</span>
          </div>
          <Button variant="ghost" size="icon" onClick={logout} className="text-destructive hover:bg-destructive/10">
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
