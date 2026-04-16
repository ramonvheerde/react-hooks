import { createFileRoute } from '@tanstack/react-router'
import { UseContextExample } from './-useContext.example'

export const Route = createFileRoute('/hooks/_useContext/useContext')({
  component: () => <UseContextExample />,
})
