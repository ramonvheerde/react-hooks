import { createFileRoute } from '@tanstack/react-router'
import { UseRefExample } from './-useRef.example'

export const Route = createFileRoute('/hooks/_useRef/useRef')({
  component: () => <UseRefExample />,
})
