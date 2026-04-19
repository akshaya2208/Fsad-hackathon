import { ComplaintStatus } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const statusConfig: Record<ComplaintStatus, { label: string; className: string }> = {
  pending: { label: 'Pending', className: 'bg-status-pending/15 text-status-pending border-status-pending/30' },
  'in-progress': { label: 'In Progress', className: 'bg-status-in-progress/15 text-status-in-progress border-status-in-progress/30' },
  resolved: { label: 'Resolved', className: 'bg-status-resolved/15 text-status-resolved border-status-resolved/30' },
  rejected: { label: 'Rejected', className: 'bg-status-rejected/15 text-status-rejected border-status-rejected/30' },
};

export const StatusBadge = ({ status }: { status: ComplaintStatus }) => {
  const config = statusConfig[status];
  return (
    <Badge variant="outline" className={cn('font-medium text-xs', config.className)}>
      {config.label}
    </Badge>
  );
};
