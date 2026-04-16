import { createFileRoute } from '@tanstack/react-router'
import { UseLayoutEffectExample } from './-useLayoutEffect.example'

export const Route = createFileRoute('/hooks/_useLayoutEffect/useLayoutEffect')({
  component: () => <UseLayoutEffectExample />,
})
