import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '@/features/coming-soon'

export const Route = createFileRoute('/_authenticated/pgy/')({
  component: () => <ComingSoon moduleKey='pgy' />,
})
