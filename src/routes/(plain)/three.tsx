import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(plain)/three')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/(plain)/three"!</div>
}
