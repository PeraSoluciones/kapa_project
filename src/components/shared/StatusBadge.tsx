'use client';

import { Badge } from '@/components/ui/badge';
import { ProjectStatus } from '@/types/project';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: ProjectStatus;
  className?: string;
}

const statusConfig: Record<
  ProjectStatus,
  { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }
> = {
  [ProjectStatus.PLANNED]: {
    label: 'Planificado',
    variant: 'secondary',
  },
  [ProjectStatus.IN_PROGRESS]: {
    label: 'En Progreso',
    variant: 'default',
  },
  [ProjectStatus.DONE]: {
    label: 'Completado',
    variant: 'outline',
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge
      variant={config.variant}
      className={cn(
        status === ProjectStatus.DONE && 'bg-green-100 text-green-800 border-green-300',
        status === ProjectStatus.IN_PROGRESS && 'bg-amber-500 text-white',
        status === ProjectStatus.PLANNED && 'bg-slate-100 text-slate-700',
        className
      )}
    >
      {config.label}
    </Badge>
  );
}
