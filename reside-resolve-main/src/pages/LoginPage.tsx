import { useApp } from '@/lib/app-context';
import { UserRole } from '@/lib/mock-data';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap, Shield, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const roles: { role: UserRole; label: string; description: string; icon: React.ReactNode; path: string }[] = [
  { role: 'student', label: 'Student', description: 'Register & track your complaints', icon: <GraduationCap className="w-8 h-8" />, path: '/student' },
  { role: 'warden', label: 'Hostel Warden', description: 'Manage & resolve complaints', icon: <Shield className="w-8 h-8" />, path: '/warden' },
  { role: 'admin', label: 'Administrator', description: 'Analytics & user management', icon: <Settings className="w-8 h-8" />, path: '/admin' },
];

const LoginPage = () => {
  const { setRole } = useApp();
  const navigate = useNavigate();

  const handleLogin = (role: UserRole, path: string) => {
    setRole(role);
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            🏠 HostelCare
          </div>
          <h1 className="text-4xl font-bold text-foreground tracking-tight">
            Complaint Management System
          </h1>
          <p className="text-muted-foreground mt-3 text-lg">
            Select your role to continue
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {roles.map((r, i) => (
            <motion.div
              key={r.role}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 * (i + 1) }}
            >
              <Card
                className="cursor-pointer group hover:shadow-lg hover:border-primary/30 transition-all duration-300 h-full"
                onClick={() => handleLogin(r.role, r.path)}
              >
                <CardContent className="p-8 text-center flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {r.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">{r.label}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{r.description}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
