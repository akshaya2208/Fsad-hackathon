import { useApp } from '@/lib/app-context';
import { DashboardLayout } from '@/components/DashboardLayout';
import { ComplaintCard } from '@/components/ComplaintCard';
import { StatusBadge } from '@/components/StatusBadge';
import { ComplaintStatus } from '@/lib/mock-data';
import { motion } from 'framer-motion';

const StudentDashboard = () => {
  const { complaints } = useApp();

  const stats: { status: ComplaintStatus; count: number }[] = [
    { status: 'pending', count: complaints.filter(c => c.status === 'pending').length },
    { status: 'in-progress', count: complaints.filter(c => c.status === 'in-progress').length },
    { status: 'resolved', count: complaints.filter(c => c.status === 'resolved').length },
  ];

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
        <h1 className="text-2xl font-bold text-foreground">My Complaints</h1>
        <p className="text-muted-foreground text-sm mt-1">Track and manage your registered complaints</p>

        <div className="grid grid-cols-3 gap-4 mt-6">
          {stats.map(s => (
            <div key={s.status} className="bg-card rounded-xl p-4 border border-border/60">
              <StatusBadge status={s.status} />
              <p className="text-3xl font-bold text-foreground mt-2">{s.count}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 space-y-3">
          {complaints.map(c => (
            <ComplaintCard key={c.id} complaint={c} />
          ))}
        </div>
      </motion.div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
