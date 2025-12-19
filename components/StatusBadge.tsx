import { ApplicationStatus } from '@/types/database.types'

const statusConfig: Record<ApplicationStatus, { label: string; bgColor: string; textColor: string; dotColor: string }> = {
  wishlist: { 
    label: 'Wishlist', 
    bgColor: 'bg-slate-100', 
    textColor: 'text-slate-700',
    dotColor: 'bg-slate-400'
  },
  applied: { 
    label: 'Applied', 
    bgColor: 'bg-blue-50', 
    textColor: 'text-blue-700',
    dotColor: 'bg-blue-400'
  },
  interview: { 
    label: 'Interview', 
    bgColor: 'bg-amber-50', 
    textColor: 'text-amber-700',
    dotColor: 'bg-amber-400'
  },
  offer: { 
    label: 'Offer', 
    bgColor: 'bg-emerald-50', 
    textColor: 'text-emerald-700',
    dotColor: 'bg-emerald-400'
  },
  rejected: { 
    label: 'Rejected', 
    bgColor: 'bg-rose-50', 
    textColor: 'text-rose-700',
    dotColor: 'bg-rose-400'
  },
  accepted: { 
    label: 'Accepted', 
    bgColor: 'bg-violet-50', 
    textColor: 'text-violet-700',
    dotColor: 'bg-violet-400'
  },
}

interface StatusBadgeProps {
  status: ApplicationStatus
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status]
  
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${config.bgColor} ${config.textColor}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dotColor}`} />
      {config.label}
    </span>
  )
}
