import { Complaint, categoryIcons, categoryLabels } from '@/lib/mock-data';
import { StatusBadge } from './StatusBadge';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, MapPin } from 'lucide-react';
import { format } from 'date-fns';

interface Props {
  complaint: Complaint;
  onClick?: () => void;
  showActions?: boolean;
}

export const ComplaintCard = ({ complaint, onClick }: Props) => {
  return (
    <Card
      className="cursor-pointer hover:shadow-md transition-shadow border-border/60"
      onClick={onClick}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <span className="text-2xl mt-0.5">{categoryIcons[complaint.category]}</span>
            <div className="min-w-0">
              <h3 className="font-semibold text-foreground text-sm truncate">{complaint.title}</h3>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{complaint.description}</p>
              <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {complaint.studentRoom}, {complaint.hostelBlock}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {format(new Date(complaint.createdAt), 'MMM d, yyyy')}
                </span>
                <span className="bg-secondary px-2 py-0.5 rounded text-secondary-foreground">
                  {categoryLabels[complaint.category]}
                </span>
              </div>
            </div>
          </div>
          <StatusBadge status={complaint.status} />
        </div>
        {complaint.assignedTo && (
          <p className="text-xs text-muted-foreground mt-3 pl-10">
            Assigned to: <span className="font-medium text-foreground">{complaint.assignedTo}</span>
          </p>
        )}
      </CardContent>
    </Card>
  );
};
