---
title: "Model UI States with TypeScript Discriminated Unions"
description: "Replace contradictory boolean flags with explicit state models for loading, success, empty, and error interfaces."
pubDate: 2026-12-15
draft: false
tags: [TypeScript, Frontend Architecture, State Management]
---

A UI often has several possible states: loading, success, empty, and error. A common first implementation uses a few booleans:

```ts
type ViewState = {
  isLoading: boolean;
  hasError: boolean;
  hasData: boolean;
};
```

Three booleans allow eight combinations. Most interfaces need only four. The type permits contradictory states such as loading and error at the same time, or success without data.

A discriminated union models the states that actually exist.

## Make invalid combinations harder to express

```ts
type User = { id: string; name: string };

type UsersState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "empty" }
  | { status: "success"; users: User[] };
```

The `status` property is the discriminant. TypeScript can narrow the union based on its value:

```ts
function getHeading(state: UsersState): string {
  switch (state.status) {
    case "loading": return "Loading users";
    case "error": return "Could not load users";
    case "empty": return "No users yet";
    case "success": return `Users (${state.users.length})`;
  }
}
```

Each branch has access only to the fields that make sense for that state. In the success branch, `users` exists. In the error branch, `message` exists.

## Let exhaustive checks protect future changes

When a new state is added, a switch should make missing behavior visible:

```ts
function assertNever(value: never): never {
  throw new Error("Unhandled state");
}

function renderMessage(state: UsersState): string {
  switch (state.status) {
    case "loading": return "Please wait…";
    case "error": return state.message;
    case "empty": return "Nothing to show.";
    case "success": return "Results are ready.";
    default: return assertNever(state);
  }
}
```

With strict TypeScript settings, the compiler can flag a branch that does not handle every union member.

## Keep transitions explicit too

Types describe valid snapshots, but a state machine also needs rules about how one state can become another. Put those rules in a reducer or transition function instead of allowing unrelated components to mutate flags independently.

```ts
type Action =
  | { type: "request" }
  | { type: "resolve"; users: User[] }
  | { type: "reject"; message: string };

function reducer(_state: UsersState, action: Action): UsersState {
  switch (action.type) {
    case "request": return { status: "loading" };
    case "resolve":
      return action.users.length === 0
        ? { status: "empty" }
        : { status: "success", users: action.users };
    case "reject": return { status: "error", message: action.message };
  }
}
```

This example deliberately keeps transition policy small. Real applications may need request identifiers to prevent an older response from overwriting newer data, cancellation, retry state, or cached results.

## Do not turn every component into a state machine

A discriminated union is useful when states have different data or behavior. It is unnecessary ceremony for a simple toggle that genuinely has two independent values. Model the domain, not the type system's capacity for elaborate types.

## Bring the model to the UI

Render loading, empty, success, and error states deliberately. Each needs appropriate content, semantics, and actions. An empty state is not an error. A loading state should not erase useful content without a reason. An error should explain what happened and whether retry is possible.

A good type does not guarantee a good interface, but it can stop impossible combinations from leaking into one.

*Make the valid states obvious. Let the compiler argue about the rest.*
