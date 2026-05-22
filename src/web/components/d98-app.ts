import { D98Element } from "./d98-element";

type HealthResponse = {
  ok: boolean;
  stack: string;
  runtime: string;
  framework: null;
  timestamp: string;
};

export class D98App extends D98Element {
  protected mount(): void {
    this.addEventListener("click", event => {
      void this.handleClick(event);
    }, { signal: this.signal });

    document.addEventListener("d98:route-change", () => {
      this.updateActiveLinks();
    }, { signal: this.signal });

    this.updateActiveLinks();
  }

  private async handleClick(event: MouseEvent): Promise<void> {
    if (!(event.target instanceof Element)) return;

    const action = event.target.closest<HTMLElement>("[data-action]");
    if (!action) return;

    if (action.dataset.action === "ping-api") {
      await this.pingApi(action);
    }
  }

  private async pingApi(action: HTMLElement): Promise<void> {
    const output = this.querySelector<HTMLOutputElement>("[data-api-output]");
    action.setAttribute("aria-busy", "true");

    if (output) {
      output.value = "Pinging /api/health…";
    }

    try {
      const response = await fetch("/api/health");
      const data = (await response.json()) as HealthResponse;

      if (output) {
        output.value = data.ok
          ? `${data.stack} is live on ${data.runtime}. ${data.timestamp}`
          : "API responded, but did not report healthy.";
      }
    } catch (error) {
      if (output) {
        output.value = error instanceof Error ? error.message : "API request failed.";
      }
    } finally {
      action.removeAttribute("aria-busy");
    }
  }

  private updateActiveLinks(): void {
    const currentPath = location.pathname;

    this.querySelectorAll<HTMLAnchorElement>("a[data-route]").forEach(link => {
      const linkPath = new URL(link.href).pathname;

      if (linkPath === currentPath) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }
}

if (!customElements.get("d98-app")) {
  customElements.define("d98-app", D98App);
}

declare global {
  interface HTMLElementTagNameMap {
    "d98-app": D98App;
  }
}
