// src/views/components/Navbar.ts
import { Cart } from '../../models/Cart';

export class Navbar {
  private cart: Cart;

  constructor() {
    this.cart = Cart.getInstance(); // Singleton eller localStorage baseret
  }

  render() {
    const navbarHTML = `
      <nav class="bg-coffee-900 text-white sticky top-0 z-50 shadow-md">
        <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <!-- Logo -->
          <a href="#" onclick="window.navigate('/')" class="flex items-center gap-3 text-2xl font-bold">
            <span class="text-3xl">☕</span>
            Sunshine Coffee
          </a>

          <!-- Menu -->
          <div class="flex items-center gap-8">
            <a href="#" onclick="window.navigate('/')" class="hover:text-amber-300 transition">Forside</a>
            <a href="#" onclick="window.navigate('/products')" class="hover:text-amber-300 transition">Produkter</a>
            
            <!-- Kurv -->
            <div onclick="window.navigate('/checkout')" class="flex items-center gap-2 cursor-pointer hover:text-amber-300 transition relative">
              <span class="text-2xl">🛒</span>
              <span id="cart-count" class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                0
              </span>
            </div>
          </div>
        </div>
      </nav>
    `;

    // Indsæt navbar øverst i #app
    const app = document.getElementById('app')!;
    const existingNav = app.querySelector('nav');
    if (existingNav) existingNav.remove();

    const navContainer = document.createElement('div');
    navContainer.innerHTML = navbarHTML;
    app.prepend(navContainer.firstElementChild!);

    this.updateCartCount();
  }

  updateCartCount() {
    const countEl = document.getElementById('cart-count');
    if (countEl) {
      countEl.textContent = this.cart.getTotalItems().toString();
    }
  }
}