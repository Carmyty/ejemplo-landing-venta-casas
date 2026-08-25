import { formatAreaLabel, formatBathLabel, formatRooms } from '@/lib/cn'
import { cn } from '@/lib/cn'
import type { Property } from '@/types/property'

export function PropertyMeta({
  property,
  className,
  showPrice = true,
}: {
  property: Property
  className?: string
  showPrice?: boolean
}) {
  return (
    <div className={cn(className)}>
      <p className="text-sm leading-relaxed text-muted">
        {property.location.city} · {property.location.neighborhood}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-charcoal">
        {formatRooms(property.bedrooms)} · {formatBathLabel(property.bathrooms)} ·{' '}
        {formatAreaLabel(property.constructionArea)}
      </p>
      {showPrice ? (
        <p className="mt-4 font-serif text-2xl leading-none text-charcoal md:text-[1.75rem]">
          {property.price}
        </p>
      ) : null}
    </div>
  )
}
