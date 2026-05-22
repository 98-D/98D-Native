type NavigationLike = EventTarget & {
  addEventListener(type: "navigate", listener: (event: NavigateEventLike) => void): void;
};

type NavigateEventLike = Event & {
  canIntercept: boolean;
  hashChange: boolean;
  downloadRequest: string | null;
  destination: {
    url: string;
    sameDocument: boolean;
  };
  intercept(options: {
    handler(): Promise<void> | void;
    focusReset?: "after-transition" | "manual";
    scroll?: "after-transition" | "manual";
  }): void;
};

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void | Promise<void>) => {
    finished: Promise<void>;
  };
};

const ROUTE_CHANGE_EVENT = "d98:route-change";

export function initRouter(): void {
  const navigation = (window as Window & { navigation?: NavigationLike }).navigation;

  if (navigation) {
    navigation.addEventListener("navigate", event => {
      const url = new URL(event.destination.url);

      if (!canInterceptNavigation(event, url)) return;

      event.intercept({
        async handler() {
          await loadPage(url);
        },
      });
    });

    return;
  }

  document.addEventListener("click", event => {
    const link = getClickedLink(event);
    if (!link || !shouldHandleLink(link)) return;

    event.preventDefault();
    history.pushState(null, "", link.href);
    void loadPage(new URL(link.href));
  });

  window.addEventListener("popstate", () => {
    void loadPage(new URL(location.href));
  });
}

function canInterceptNavigation(event: NavigateEventLike, url: URL): boolean {
  if (!event.canIntercept) return false;
  if (event.hashChange || event.destination.sameDocument) return false;
  if (event.downloadRequest) return false;
  return isAppUrl(url);
}

function getClickedLink(event: MouseEvent): HTMLAnchorElement | null {
  if (event.defaultPrevented) return null;
  if (event.button !== 0) return null;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;
  if (!(event.target instanceof Element)) return null;
  return event.target.closest<HTMLAnchorElement>("a[href]");
}

function shouldHandleLink(link: HTMLAnchorElement): boolean {
  if (link.target && link.target !== "_self") return false;
  if (link.hasAttribute("download")) return false;
  if (link.hasAttribute("data-no-router")) return false;
  return isAppUrl(new URL(link.href));
}

function isAppUrl(url: URL): boolean {
  if (url.origin !== location.origin) return false;
  if (url.pathname.startsWith("/api/")) return false;
  return true;
}

async function loadPage(url: URL): Promise<void> {
  const response = await fetch(url, {
    headers: {
      "X-98D-Navigation": "true",
    },
  });

  if (!response.ok) {
    location.assign(url);
    return;
  }

  const text = await response.text();
  const nextDocument = new DOMParser().parseFromString(text, "text/html");
  const currentMain = document.querySelector("main");
  const nextMain = nextDocument.querySelector("main");

  if (!currentMain || !nextMain) {
    location.assign(url);
    return;
  }

  const swap = () => {
    document.title = nextDocument.title;
    currentMain.replaceWith(nextMain);
    document.dispatchEvent(new CustomEvent(ROUTE_CHANGE_EVENT, { detail: { url: url.href } }));
    document.querySelector<HTMLElement>("main")?.focus({ preventScroll: true });
  };

  const transitionDocument = document as ViewTransitionDocument;

  if (!transitionDocument.startViewTransition) {
    swap();
    return;
  }

  await transitionDocument.startViewTransition(swap).finished.catch(() => undefined);
}
