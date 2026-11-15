## The core idea

**Contextual typing is when TypeScript figures out an expression's type from _where it's written_, instead of from the expression itself.**

There are two directions TypeScript can reason in:

```
Normal inference (inside-out):      value → type
  const a = 5;                      "the value is 5, so a is number"

Contextual typing (outside-in):     expected type → value's type
  const f: (x: number) => void = x => {};
                                    "something here must be (x: number) => void,
                                     so x must be number"
```

The "context" is whatever type TypeScript _expects_ at that spot: a variable's annotation, a function's parameter type, a declared return type, and so on.

## Use cases

**1. Callback parameters (the one you meet most)**

```ts
[1, 2, 3].map((x) => x * 2);
```

`x` has no annotation. `map` expects `(value: number, ...) => U`, so `x` is `number`.

**2. Variables with an annotation**

```ts
const handler: (e: MouseEvent) => void = (e) => {
  console.log(e.clientX); // e: MouseEvent
};
```

**3. Object literal members**

```ts
interface Handlers {
  onClick: (id: number) => void;
}

const h: Handlers = {
  onClick: (id) => console.log(id + 1), // id: number
};
```

This is how React props like `onChange={e => ...}` get typed.

**4. Return values**

```ts
function makeAdder(): (n: number) => number {
  return (n) => n + 1; // n: number, from the declared return type
}
```

**5. Keeping literals precise (no widening)**

```ts
const a = { dir: "up" }; // dir: string
const b: { dir: "up" | "down" } = { dir: "up" }; // dir: "up", because the context allows literals
```

The context says "a literal is fine here", so TS doesn't widen. The same applies to function arguments:

```ts
declare function move(d: "up" | "down"): void;
move("up"); // "up" is checked as a literal, not widened to string
```

**6. Arrays becoming tuples**

```ts
const t1 = ["a", 1]; // (string | number)[]
const t2: [string, number] = ["a", 1]; // [string, number], the context asks for a tuple
```

**7. Passing through `? :`, `||`, `??` and parentheses**

```ts
const f: (x: number) => number = flag ? (x) => x + 1 : (x) => x - 1; // both x are number
```

The context flows into each branch.

**8. Type assertions and `satisfies`**

```ts
const g = ((x) => x * 2) as (n: number) => number; // x: number

const cfg = { port: 80 } satisfies { port: number }; // checks against the context, but keeps the value's own type
```

**9. Generic calls (the link to your earlier question)**

```ts
declare function make<T>(): T[];
const xs: number[] = make(); // context number[] → T = number
```

This is the "return type" inference from the guide. The expected type of the call gives a (low-priority) candidate for `T`. And when a lambda's context is `(t: T) => U`, TS has to work out `T` _first_, which is why those lambdas are "context sensitive".

## When there's no context

If nothing tells TypeScript the expected type, the parameter has no type to borrow:

```ts
const double = (x) => x * 2; // ❌ 'x' implicitly has an 'any' type (with noImplicitAny)
```

You can fix it by writing the type yourself (`(x: number) => ...`) or by writing the function where a context exists:

```ts
const double: (x: number) => number = (x) => x * 2; // ✅
[1, 2].map((x) => x * 2); // ✅
```

A common surprise is defining a callback in a separate variable and passing it later. The context is available at the _call_, but not where you wrote the function, so you lose the automatic typing.

Contextual typing and your earlier questions are the same machinery. "Context sensitive" just means "this function has un-annotated parameters, so it _needs_ contextual typing before it can be checked."
