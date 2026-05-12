// src/router/router.ts
type RouteHandler = () => void;

export class Router {
  private routes: Map<string, RouteHandler> = new Map();
  private currentPath: string = '';

  constructor() {
    window.addEventListener('popstate', () => this.handleRouteChange());
  }

  // Tilføj en route
  addRoute(path: string, handler: RouteHandler) {
    this.routes.set(path, handler);
  }

  // Naviger til en ny side
  navigate(path: string) {
    history.pushState({}, '', path);
    this.handleRouteChange();
  }

  // Håndter ruteændring
  private handleRouteChange() {
    let path = window.location.pathname;

    // Håndter produkt-detalje route: /product/123
    if (path.startsWith('/product/')) {
      const handler = this.routes.get('/product/:id');
      if (handler) {
        handler();
        return;
      }
    }

    const handler = this.routes.get(path) || this.routes.get('/'); // fallback til home
    if (handler) {
      handler();
    }
  }

  init() {
    this.handleRouteChange();
  }

  // Hjælpefunktion til at få produkt ID fra URL
  getProductId(): string | null {
    const path = window.location.pathname;
    const match = path.match(/\/product\/(.+)/);
    return match ? match[1] : null;
  }
}

// Global helper (så du kan kalde navigate fra alle komponenter)
declare global {
  interface Window {
    navigate: (path: string) => void;
  }
}

window.navigate = (path: string) => {
  const router = (window as any).routerInstance;
  if (router) router.navigate(path);
};