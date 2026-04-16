import { createFileRoute } from '@tanstack/react-router'
import { UseCallbackExample } from './-useCallback.example'

export const Route = createFileRoute('/hooks/_useCallback/useCallback')({
  component: () => <UseCallbackExample />,
})
