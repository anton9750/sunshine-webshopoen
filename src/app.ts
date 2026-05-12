// src/app.ts
import { Router } from './router/router';
import { HomePage } from './views/pages/HomePage';
import { ProductsPage } from './views/pages/ProductsPage';
import { ProductDetailPage } from './views/pages/ProductDetailPage';
import { CheckoutPage } from './views/pages/CheckoutPage';
import { Navbar } from './views/components/navbar';

const router = new Router();
(window as any).routerInstance = router;

document.addEventListener('DOMContentLoaded', () => {
  // Render navbar først
  new Navbar().render();

  // Tilføj routes
  router.addRoute('/', () => new HomePage().render());
  router.addRoute('/products', () => new ProductsPage().render());
  router.addRoute('/product/:id', () => {
    const id = router.getProductId();
    if (id) new ProductDetailPage(id).render();
  });
  router.addRoute('/checkout', () => new CheckoutPage().render());

  router.init();
});