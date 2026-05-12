// src/views/pages/HomePage.ts
import { ApiClient, Product } from '../../services/apiClient';   // ← vigtigt: Product med!
import { Cart } from '../../models/Cart';
import { createProductCard } from '../components/ProductCard';

export class HomePage {
  private api = new ApiClient();
  private cart = Cart.getInstance();

  async render() {
    const app = document.getElementById('app')!;

    let featuredProducts: Product[] = [];

    try {
      const allProducts = await this.api.getProducts();
      featuredProducts = allProducts.slice(0, 4); // Tag de første 4 som featured
    } catch (error) {
      console.error('Kunne ikke hente produkter:', error);
    }

    const html = `
      <!-- Hero -->
      <div class="bg-coffee-900 text-white py-24">
        <div class="max-w-7xl mx-auto px-6 text-center">
          <h1 class="text-6xl font-bold mb-6">We Love Coffee</h1>
          <p class="text-2xl mb-10">And all the people who make it</p>
          <button onclick="window.navigate('/products')" 
                  class="bg-white text-coffee-900 px-10 py-4 rounded-2xl text-lg font-semibold hover:bg-amber-100 transition">
            Shop Now
          </button>
        </div>
      </div>

      <!-- Featured Products -->
      <div class="max-w-7xl mx-auto px-6 py-16">
        <div class="flex justify-between items-end mb-8">
          <h2 class="text-4xl font-semibold">Vores favoritter</h2>
          <a onclick="window.navigate('/products')" class="text-coffee-800 hover:underline cursor-pointer font-medium">
            Se alle produkter →
          </a>
        </div>

        <div id="featured-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Product cards bliver indsat her -->
        </div>
      </div>
    `;

    app.innerHTML = html;

    // Render produkterne
    this.renderFeaturedProducts(featuredProducts);
  }

  private renderFeaturedProducts(products: Product[]) {
    const container = document.getElementById('featured-grid')!;
    if (!container) return;

    container.innerHTML = '';

    if (products.length === 0) {
      container.innerHTML = `<p class="col-span-full text-center py-12 text-gray-500">Ingen produkter fundet.</p>`;
      return;
    }

    products.forEach(product => {
      const card = createProductCard(product, (p: Product) => {
        this.cart.addItem(p);
        this.showToast(`${p.name} tilføjet til kurven!`);
      });
      container.appendChild(card);
    });
  }

  private showToast(message: string) {
    const toast = document.createElement('div');
    toast.className = "fixed bottom-6 right-6 bg-coffee-900 text-white px-6 py-4 rounded-2xl shadow-xl z-50 flex items-center gap-3";
    toast.innerHTML = `✅ ${message}`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  }
}