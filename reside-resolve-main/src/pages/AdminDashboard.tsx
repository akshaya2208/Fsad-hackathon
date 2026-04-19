import { useApp } from '@/lib/app-context';
import { DashboardLayout } from '@/components/DashboardLayout';
import { categoryLabels, ComplaintCategory, ComplaintStatus } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { motion } from 'framer-motion';

const statusColors: Record<ComplaintStatus, string> = {
  pending: 'hsl(38, 92%, 50%)',
  'in-progress': 'hsl(217, 91%, 60%)',
  resolved: 'hsl(142, 71%, 45%)',
  rejected: 'hsl(0, 72%, 51%)',
};

const AdminDashboard = () => {
  const { complaints } = useApp();

  const statusData = (['pending', 'in-progress', 'resolved', 'rejected'] as ComplaintStatus[]).map(s => ({
    name: s.charAt(0).toUpperCase() + s.slice(1).replace('-', ' '),
    value: complaints.filter(c => c.status === s).length,
    fill: statusColors[s],
  }));

  const categoryData = (Object.keys(categoryLabels) as ComplaintCategory[]).map(cat => ({
    name: categoryLabels[cat],
    count: complaints.filter(c => c.category === cat).length,
  })).filter(d => d.count > 0);

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-2xl font-bold text-foreground">Analytics Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Overview of complaint trends and statistics</p>

        {/* Summary cards */}
        <div className="grid grid-cols-4 gap-4 mt-6">
          {[
            { label: 'Total', value: complaints.length, color: 'text-foreground' },
            { label: 'Pending', value: complaints.filter(c => c.status === 'pending').length, color: 'text-status-pending' },
            { label: 'In Progress', value: complaints.filter(c => c.status === 'in-progress').length, color: 'text-status-in-progress' },
            { label: 'Resolved', value: complaints.filter(c => c.status === 'resolved').length, color: 'text-status-resolved' },
          ].map(s => (
            <Card key={s.label}>
              <CardContent className="p-5">
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className={`text-3xl font-bold mt-1 ${s.color}`}>{s.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <Card>
            <CardHeader><CardTitle className="text-base">Complaints by Category</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={categoryData}>
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" fill="hsl(168, 60%, 38%)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Status Distribution</CardTitle></CardHeader>
            <CardContent className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value">
                    {statusData.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
