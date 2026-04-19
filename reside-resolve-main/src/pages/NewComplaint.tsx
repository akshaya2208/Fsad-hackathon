import { useState } from 'react';
import { useApp } from '@/lib/app-context';
import { DashboardLayout } from '@/components/DashboardLayout';
import { ComplaintCategory, categoryLabels, Complaint } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const NewComplaint = () => {
  const { addComplaint } = useApp();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ComplaintCategory | ''>('');
  const [room, setRoom] = useState('');
  const [block, setBlock] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !category || !room || !block) {
      toast.error('Please fill all required fields');
      return;
    }

    const newComplaint: Complaint = {
      id: `C${String(Date.now()).slice(-4)}`,
      title,
      description,
      category: category as ComplaintCategory,
      status: 'pending',
      studentName: 'Current Student',
      studentRoom: room,
      hostelBlock: block,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addComplaint(newComplaint);
    toast.success('Complaint registered successfully!');
    navigate('/student');
  };

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-2xl font-bold text-foreground">Register New Complaint</h1>
        <p className="text-muted-foreground text-sm mt-1">Fill in the details below to submit your complaint</p>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg">Complaint Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Room Number</Label>
                  <Input placeholder="e.g. A-204" value={room} onChange={e => setRoom(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Hostel Block</Label>
                  <Select value={block} onValueChange={setBlock}>
                    <SelectTrigger><SelectValue placeholder="Select block" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Block A">Block A</SelectItem>
                      <SelectItem value="Block B">Block B</SelectItem>
                      <SelectItem value="Block C">Block C</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={category} onValueChange={(v) => setCategory(v as ComplaintCategory)}>
                  <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                  <SelectContent>
                    {Object.entries(categoryLabels).map(([key, label]) => (
                      <SelectItem key={key} value={key}>{label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Title</Label>
                <Input placeholder="Brief description of the issue" value={title} onChange={e => setTitle(e.target.value)} />
              </div>

              <div className="space-y-2">
                <Label>Detailed Description</Label>
                <Textarea
                  placeholder="Provide as much detail as possible..."
                  rows={4}
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="submit">Submit Complaint</Button>
                <Button type="button" variant="outline" onClick={() => navigate('/student')}>Cancel</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </DashboardLayout>
  );
};

export default NewComplaint;
