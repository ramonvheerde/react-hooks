import { createFileRoute } from '@tanstack/react-router'
import { UseEffectExample } from './-useEffect.example'

export const Route = createFileRoute('/hooks/_useEffect/useEffect')({
  component: () => <UseEffectExample />,
})
