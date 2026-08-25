import { cn } from '@/lib/cn'
import type { PropertyStatus } from '@/types/property'

const statusLabel: Record<PropertyStatus, string> = {
  available: 'Disponible',
  reserved: 'Reservada',
  sold: 'Vendida',
}

export function PropertyStatusMark({
  status,
  onDark = false,
}: {
  status: PropertyStatus
  onDark?: boolean
}) {
  return (
    <p className={cn('eyebrow', onDark ? 'text-stone' : 'text-muted')}>
      <span className="mr-3 inline-block h-px w-5 translate-y-[-0.2em] bg-bronze" aria-hidden />
      {statusLabel[status]}
    </p>
  )
}
