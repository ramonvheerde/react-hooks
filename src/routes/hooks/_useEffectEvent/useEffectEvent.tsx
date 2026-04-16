import { createFileRoute } from '@tanstack/react-router'
import { UseEffectEventExample } from './-useEffectEvent.example'

export const Route = createFileRoute('/hooks/_useEffectEvent/useEffectEvent')({
  component: () => <UseEffectEventExample />,
})
