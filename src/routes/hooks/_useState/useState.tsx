import { createFileRoute } from '@tanstack/react-router'
import { UseStateExample } from './-useState.example'

export const Route = createFileRoute('/hooks/_useState/useState')({
  component: () => <UseStateExample />,
})
