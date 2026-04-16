import { createFileRoute } from '@tanstack/react-router'
import { UseDeferredValueExample } from './-useDeferredValue.example'

export const Route = createFileRoute('/hooks/_useDeferredValue/useDeferredValue')({
  component: () => <UseDeferredValueExample />,
})
