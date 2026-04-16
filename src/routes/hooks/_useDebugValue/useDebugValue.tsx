import { createFileRoute } from '@tanstack/react-router'
import { UseDebugValueExample } from './-useDebugValue.example'

export const Route = createFileRoute('/hooks/_useDebugValue/useDebugValue')({
  component: () => <UseDebugValueExample />,
})
