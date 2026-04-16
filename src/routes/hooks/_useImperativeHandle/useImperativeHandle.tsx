import { createFileRoute } from '@tanstack/react-router'
import { UseImperativeHandleExample } from './-useImperativeHandle.example'

export const Route = createFileRoute('/hooks/_useImperativeHandle/useImperativeHandle')({
  component: () => <UseImperativeHandleExample />,
})
