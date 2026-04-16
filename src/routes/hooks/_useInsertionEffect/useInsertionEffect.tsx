import { createFileRoute } from '@tanstack/react-router'
import { UseInsertionEffectExample } from './-useInsertionEffect.example'

export const Route = createFileRoute('/hooks/_useInsertionEffect/useInsertionEffect')({
  component: () => <UseInsertionEffectExample />,
})
