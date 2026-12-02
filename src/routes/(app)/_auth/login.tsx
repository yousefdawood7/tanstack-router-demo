import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(app)/_auth/login')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/(app)/_auth/login"!</div>
}
