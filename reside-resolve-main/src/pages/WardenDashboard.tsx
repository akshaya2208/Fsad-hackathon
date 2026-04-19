import { useState } from 'react';
import { useApp } from '@/lib/app-context';
import { DashboardLayout } from '@/components/DashboardLayout';
import { ComplaintCard } from '@/components/ComplaintCard';
import { ComplaintStatus, categoryLabels } from '@/lib/mock-data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { StatusBadge } from '@/components/StatusBadge';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import type { Complaint } from '@/lib/mock-data';

const WardenDashboard = () => {
  const { complaints, updateComplaint } = useApp();
  const [filter, setFilter] = useState<string>('all');
  const [selected, setSelected] = useState<Complaint | null>(null);
  const [newStatus, setNewStatus] = useState<ComplaintStatus>('pending');
  const [assignee, setAssignee] = useState('');

  const filtered = filter === 'all' ? complaints : complaints.filter(c => c.status === filter);

  const handleUpdate = () => {
    if (!selected) return;
    updateComplaint(selected.id, { status: newStatus, assignedTo: assignee || selected.assignedTo });
    toast.success(`Complaint ${selected.id} updated`);
    setSelected(null);
  };

  const openDetail = (c: Complaint) => {
    setSelected(c);
    setNewStatus(c.status);
    setAssignee(c.assignedTo || '');
  };

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">All Complaints</h1>
            <p className="text-muted-foreground text-sm mt-1">{complaints.length} total complaints</p>
          </div>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="mt-6 space-y-3">
          {filtered.map(c => (
            <ComplaintCard key={c.id} complaint={c} onClick={() => openDetail(c)} />
          ))}
          {filtered.length === 0 && (
            <p className="text-muted-foreground text-center py-12">No complaints found</p>
          )}
        </div>

        <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
          <DialogContent className="max-w-lg">
            {selected && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-lg">{selected.title}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 mt-2">
                  <div className="flex items-center gap-2">
                    <StatusBadge status={selected.status} />
                    <span className="text-xs text-muted-foreground">ID: {selected.id}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{selected.description}</p>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div><span className="text-muted-foreground">Student:</span> {selected.studentName}</div>
                    <div><span className="text-muted-foreground">Room:</span> {selected.studentRoom}</div>
                    <div><span className="text-muted-foreground">Block:</span> {selected.hostelBlock}</div>
                    <div><span className="text-muted-foreground">Category:</span> {categoryLabels[selected.category]}</div>
                  </div>
                  <hr className="border-border" />
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label>Update Status</Label>
                      <Select value={newStatus} onValueChange={(v) => setNewStatus(v as ComplaintStatus)}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="in-progress">In Progress</SelectItem>
                          <SelectItem value="resolved">Resolved</SelectItem>
                          <SelectItem value="rejected">Rejected</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Assign To</Label>
                      <Input placeholder="Staff name" value={assignee} onChange={e => setAssignee(e.target.value)} />
                    </div>
                    <Button onClick={handleUpdate} className="w-full">Update Complaint</Button>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </motion.div>
    </DashboardLayout>
  );
};

export default WardenDashboard;
