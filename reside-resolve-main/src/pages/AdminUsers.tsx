import { DashboardLayout } from '@/components/DashboardLayout';
import { mockUsers } from '@/lib/mock-data';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

const roleBadge = (role: string) => {
  const styles: Record<string, string> = {
    student: 'bg-primary/10 text-primary border-primary/20',
    warden: 'bg-status-in-progress/10 text-status-in-progress border-status-in-progress/20',
    admin: 'bg-status-pending/10 text-status-pending border-status-pending/20',
  };
  return <Badge variant="outline" className={styles[role]}>{role.charAt(0).toUpperCase() + role.slice(1)}</Badge>;
};

const AdminUsers = () => {
  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-2xl font-bold text-foreground">User Management</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage system users and roles</p>

        <div className="mt-6 bg-card rounded-xl border border-border/60 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Hostel</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockUsers.map(user => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell className="text-muted-foreground">{user.email}</TableCell>
                  <TableCell>{roleBadge(user.role)}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {user.hostelBlock ? `${user.roomNumber}, ${user.hostelBlock}` : '—'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </motion.div>
    </DashboardLayout>
  );
};

export default AdminUsers;
