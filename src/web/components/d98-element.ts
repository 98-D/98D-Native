export abstract class D98Element extends HTMLElement {
  #abort: AbortController | null = null;

  protected get signal(): AbortSignal {
    if (!this.#abort) {
      throw new Error(`${this.localName} is not connected`);
    }

    return this.#abort.signal;
  }

  connectedCallback(): void {
    if (this.#abort) return;

    this.#abort = new AbortController();
    this.mount();
  }

  disconnectedCallback(): void {
    this.#abort?.abort();
    this.#abort = null;
    this.unmount?.();
  }

  protected abstract mount(): void;
  protected unmount?(): void;

  protected emit<T>(type: string, detail: T): boolean {
    return this.dispatchEvent(
      new CustomEvent<T>(type, {
        detail,
        bubbles: true,
        composed: true,
        cancelable: true,
      }),
    );
  }
}
