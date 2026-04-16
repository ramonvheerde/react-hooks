import { createFileRoute } from '@tanstack/react-router'
import { UseMemoExample } from './-useMemo.example'

export const Route = createFileRoute('/hooks/_useMemo/useMemo')({
  component: () => <UseMemoExample />,
})
