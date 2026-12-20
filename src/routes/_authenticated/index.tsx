import { createFileRoute } from '@tanstack/react-router'
import { Portal } from '@/features/portal'

export const Route = createFileRoute('/_authenticated/')({
  component: Portal,
})
