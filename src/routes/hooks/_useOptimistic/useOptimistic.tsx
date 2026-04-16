import { createFileRoute } from '@tanstack/react-router'
import { UseOptimisticExample } from './-useOptimistic.example'

export const Route = createFileRoute('/hooks/_useOptimistic/useOptimistic')({
    component: () => <UseOptimisticExample />,
})
