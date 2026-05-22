import { html } from "../src/shared/html";

const tagName = Bun.argv[2];

if (!tagName || !/^[a-z][a-z0-9]*-[a-z0-9-]+$/.test(tagName)) {
  console.error("Usage: bun run create:component d98-example-card");
  console.error("Custom element names must be lowercase and include a dash.");
  process.exit(1);
}

const className = tagName
  .split("-")
  .map(part => part.charAt(0).toUpperCase() + part.slice(1))
  .join("");

const filePath = `src/web/components/${tagName}.ts`;

const source = html`
  import { D98Element } from "./d98-element";

  export class ${className} extends D98Element {
    protected mount(): void {
      // Level 1 default: Light DOM lifecycle island.
      // Query existing markup and bind behavior with this.signal.
    }
  }

  if (!customElements.get("${tagName}")) {
    customElements.define("${tagName}", ${className});
  }

  declare global {
    interface HTMLElementTagNameMap {
      "${tagName}": ${className};
    }
  }
`;

await Bun.write(filePath, source.trimStart());
console.log(`Created ${filePath}`);
