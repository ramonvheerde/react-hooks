import { createFileRoute } from '@tanstack/react-router'
import { UseTransitionExample } from './-useTransition.example'

export const Route = createFileRoute('/hooks/_useTransition/useTransition')({
  component: () => <UseTransitionExample />,
})
