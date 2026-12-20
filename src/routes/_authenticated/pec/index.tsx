import { createFileRoute } from '@tanstack/react-router'
import { PECPage } from '@/features/pec'

export const Route = createFileRoute('/_authenticated/pec/')({
  component: PECPage,
})
