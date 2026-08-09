import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  Settings, 
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle';


export function DashboardLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // In a real app, clear auth tokens here
    navigate('/login');
  };

  const navItems = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'My Projects', path: '/dashboard/projects', icon: FolderKanban },
    { name: 'Settings', path: '/dashboard/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b-2 border-black bg-white sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent-yellow rounded-md border-2 border-black flex items-center justify-center font-black text-black">
            J
          </div>
          <span className="font-black tracking-widest uppercase">Journify</span>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-md border-2 border-black bg-white brutal-shadow-sm"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6 text-black" /> : <Menu className="w-6 h-6 text-black" />}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <aside className={`
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 transition-transform duration-300 ease-in-out
        fixed md:sticky top-[74px] md:top-0 left-0 z-40
        w-full md:w-64 h-[calc(100vh-74px)] md:h-screen
        bg-white border-r-2 border-black flex flex-col
      `}>
        <div className="hidden md:flex items-center gap-3 p-6 border-b-2 border-black">
          <div className="w-10 h-10 bg-accent-yellow rounded-md border-2 border-black flex items-center justify-center font-black text-black text-xl">
            J
          </div>
          <span className="font-black tracking-widest uppercase text-xl">Journify</span>
        </div>

        <nav className="flex-1 p-6 space-y-4 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/dashboard'}
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-lg border-2 font-bold uppercase text-sm tracking-widest transition-all
                ${isActive 
                  ? 'border-black bg-accent-cyan text-black brutal-shadow-sm' 
                  : 'border-transparent text-gray-600 hover:border-black hover:bg-gray-50'
                }
              `}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="p-6 border-t-2 border-black flex flex-col gap-4">
          <div className="hidden md:flex justify-between items-center w-full">
            <span className="font-bold text-sm tracking-widest uppercase">Theme</span>
            <ThemeToggle />
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-lg border-2 border-transparent hover:border-black hover:bg-accent-pink font-bold uppercase text-sm tracking-widest transition-all text-gray-600 hover:text-black brutal-hover-sm"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col relative">
        <div className="flex-1 p-6 md:p-10 overflow-y-auto z-10 relative">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
