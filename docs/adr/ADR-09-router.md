# ADR-09: Router

## Context
Mihasa is a single-page app with many screens (dashboard, calendar, tasks, courses, exam prep and more) that RFC-003 will wire together. The two serious candidates are React Router (data router) and TanStack Router. The author knows some React and TypeScript and is new to routing libraries.

## Decision
Use React Router in data-router mode (package `react-router`). It is installed in RFC-001; routes are added in RFC-003.

Reasons:
- It has the largest ecosystem and the most tutorials, answers and examples, so problems are easier to look up.
- It introduces the least new vocabulary for someone who already knows some React.
- Data-router loaders, actions and error elements cover what the app shell needs.

## Consequences
- Route paths are plain strings, so a typo is not caught by TypeScript the way TanStack Router's type-safe routes would catch it. Route paths should live in one place to limit this.
- TanStack Router's stronger type safety is given up in exchange for the larger body of examples.
- If this proves painful, the decision is cheap to revisit before RFC-003 builds routes. After that, switching means rewriting every route and link.
