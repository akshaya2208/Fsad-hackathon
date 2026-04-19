import { useApp } from '@/lib/app-context';
import { UserRole } from '@/lib/mock-data';
import { LogOut, Home, FileText, Users, BarChart3, ClipboardList } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const roleLabels: Record<UserRole, string> = {
  student: 'Student Portal',
  warden: 'Warden Dashboard',
  admin: 'Admin Panel',
};

const navItems: Record<UserRole, { label: string; path: string; icon: React.ReactNode }[]> = {
  student: [
    { label: 'My Complaints', path: '/student', icon: <ClipboardList className="w-4 h-4" /> },
    { label: 'New Complaint', path: '/student/new', icon: <FileText className="w-4 h-4" /> },
  ],
  warden: [
    { label: 'All Complaints', path: '/warden', icon: <ClipboardList className="w-4 h-4" /> },
  ],
  admin: [
    { label: 'Analytics', path: '/admin', icon: <BarChart3 className="w-4 h-4" /> },
    { label: 'Users', path: '/admin/users', icon: <Users className="w-4 h-4" /> },
  ],
};

export const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { role, setRole } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  if (!role) return null;

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar text-sidebar-foreground flex flex-col shrink-0">
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <Home className="w-5 h-5 text-sidebar-primary" />
            <span className="font-semibold text-sidebar-primary-foreground text-sm">HostelCare</span>
          </div>
          <p className="text-xs text-sidebar-foreground/60 mt-1">{roleLabels[role]}</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems[role].map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                location.pathname === item.path
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <Button
            variant="ghost"
            className="w-full justify-start gap-2 text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
            onClick={() => {
              setRole(null);
              navigate('/');
            }}
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
};
