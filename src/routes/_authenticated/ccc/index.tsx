import { createFileRoute } from '@tanstack/react-router'
import { CCCPage } from '@/features/ccc'

export const Route = createFileRoute('/_authenticated/ccc/')({
  component: CCCPage,
})
