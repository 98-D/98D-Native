# 98D Native Starter

A blank reusable GitHub template for the **98D Native Stack**:

```txt
Bun-native fullstack
HTML-first
CSS-first
TypeScript logic
Web Components lifecycle
Bun.serve API
Zero frontend framework
Zero backend framework
```

No React. No Vite. No Hono. No Tailwind. No CSS-in-JS.

## Start

```sh
bun install
bun run dev
```

Open the printed local URL, usually `http://localhost:3000`.

## Scripts

```sh
bun run dev              # Bun dev server + hot reload
bun run check            # TypeScript type check
bun test                 # Bun test runner
bun run build            # Production Bun fullstack build
bun run start            # Run dist/server.js
bun run create:component d98-example-card
```

## Project shape

```txt
src/
  server.ts                 # Bun.serve, HTML route, API routes
  server/responses.ts       # JSON / 404 helpers
  shared/html.ts            # String.raw html + escapeHtml
  types/html.d.ts           # HTML import declaration
  web/
    index.html              # HTML entrypoint
    main.ts                 # client entrypoint
    router.ts               # progressive native router
    assets/favicon.svg
    components/
      d98-element.ts        # fresh AbortController base class
      d98-app.ts            # Level 1 Light DOM app shell behavior
    styles/
      reset.css
      tokens.css
      base.css
      layout.css
      motion.css
```

## GitHub template setup

1. Create a new GitHub repo.
2. Upload these files.
3. In GitHub: **Settings → General → Template repository**.
4. For each new frontend project, click **Use this template**.

## Add routes

Add new app routes in `src/server.ts`:

```ts
routes: {
  "/": index,
  "/about": index,
  "/pricing": index,
}
```

The client router progressively enhances normal links. Plain `<a href="/pricing">` still works as a normal page load if JavaScript is unavailable.

## Add a Level 1 component

```sh
bun run create:component d98-project-card
```

Then import it from `src/web/main.ts`:

```ts
import "./components/d98-project-card";
```

## 98D rules

- Use plain HTML first.
- Use Level 1 Light DOM components by default.
- Use Shadow DOM only when internals need protection.
- Use ElementInternals only for real form-associated custom controls.
- Use native forms for boring forms.
- Use CSS tokens before component-specific styling.
- Escape server-rendered values before interpolating into HTML.
