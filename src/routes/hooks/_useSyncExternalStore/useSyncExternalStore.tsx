import { createFileRoute } from '@tanstack/react-router'
import { UseSyncExternalStoreExample } from './-useSyncExternalStore.example'

export const Route = createFileRoute('/hooks/_useSyncExternalStore/useSyncExternalStore')({
  component: () => <UseSyncExternalStoreExample />,
})
