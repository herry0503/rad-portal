import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '@/features/coming-soon'

export const Route = createFileRoute('/_authenticated/rotation/')({
  component: () => <ComingSoon moduleKey='rotation' />,
})
