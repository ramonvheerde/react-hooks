import { createFileRoute } from '@tanstack/react-router'
import { UseActionStateExample } from './-useActionState.example'

export const Route = createFileRoute('/hooks/_useActionState/useActionState')({
  component: () => <UseActionStateExample />,
})
