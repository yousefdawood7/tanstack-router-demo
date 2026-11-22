import { createFileRoute } from "@tanstack/react-router";
import { useStore } from "../lib/store";

export const Route = createFileRoute("/counter")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <Parent>
      <Inc />
      <Dec />
    </Parent>
  );
}

type ParentProps = {
  children: React.ReactNode;
};
function Parent({ children }: ParentProps) {
  const counter = useStore((state) => state.counter);
  return (
    <div>
      <h1>Current Counter: {counter}</h1>
      <div className="flex gap-4">{children}</div>
    </div>
  );
}

function Inc() {
  const inc = useStore((state) => state.inc);
  console.log("CALLED");

  return <button onClick={inc}>+</button>;
}

function Dec() {
  const dec = useStore((state) => state.dec);
  console.log("DEC CALLED");

  return <button onClick={dec}>-</button>;
}
