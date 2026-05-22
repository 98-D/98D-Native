# 98D Native Stack

Bun-native fullstack. HTML-first. CSS-first. TypeScript logic. Web Components lifecycle. Bun.serve API. Zero frontend framework. Zero backend framework.

## Component levels

- **Level 0:** Plain semantic HTML. Use this most.
- **Level 1:** Light DOM Custom Element. Default component style.
- **Level 2:** Shadow DOM component. Use when internals need protection.
- **Level 3:** Form-associated custom element. Use when it must behave like a native form control.
- **Level 4:** Advanced primitive. Shadow DOM + ElementInternals + CustomStateSet + `::part()` + adoptedStyleSheets.

## Contract

- Attributes down for simple serializable config.
- Properties down for rich JavaScript data.
- CustomEvent up for actions.
- AbortController for cleanup.
- Templates for repeated structure.
- Light DOM unless isolation matters.
- Shadow DOM only with a reason.
- ElementInternals only for form-native controls.
- CSS tokens everywhere.
- Escape server-rendered HTML output.
