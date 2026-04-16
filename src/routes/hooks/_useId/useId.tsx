import { createFileRoute } from '@tanstack/react-router'
import { UseIdExample } from './-useId.example'

export const Route = createFileRoute('/hooks/_useId/useId')({
  component: () => <UseIdExample />,
})
