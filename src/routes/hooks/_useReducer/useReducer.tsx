import { createFileRoute } from '@tanstack/react-router'
import { UseReducerExample } from './-useReducer.example'

export const Route = createFileRoute('/hooks/_useReducer/useReducer')({
  component: () => <UseReducerExample />,
})
