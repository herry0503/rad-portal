import { type SVGProps } from 'react'
import { cn } from '@/lib/utils'

/** 放射線（三葉）符號 */
export function RadiationIcon({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox='0 0 24 24'
      xmlns='http://www.w3.org/2000/svg'
      fill='currentColor'
      aria-hidden='true'
      className={cn('size-6', className)}
      {...props}
    >
      <circle cx='12' cy='12' r='2' />
      <path d='M13.6 14.77L17.25 21.09A10.5 10.5 0 0 1 6.75 21.09L10.4 14.77A3.2 3.2 0 0 0 13.6 14.77ZM8.8 12L1.5 12A10.5 10.5 0 0 1 6.75 2.91L10.4 9.23A3.2 3.2 0 0 0 8.8 12ZM13.6 9.23L17.25 2.91A10.5 10.5 0 0 1 22.5 12L15.2 12A3.2 3.2 0 0 0 13.6 9.23Z' />
    </svg>
  )
}
