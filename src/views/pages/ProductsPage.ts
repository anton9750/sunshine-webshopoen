// src/views/pages/ProductsPage.ts
import { ApiClient, Product } from '../../services/apiClient';
import { Cart } from '../../models/Cart';
import { createProductCard } from '../components/ProductCard';

export class ProductsPage {
  private api = new ApiClient();
  private cart = Cart.getInstance();
  private allProducts: Product[] = [];

  async render() {
    const app = document.getElementById('app')!;

    const html = `
      <div class="max-w-7xl mx-auto px-6 py-12">
        <div class="flex justify-between items-center mb-10">
          <h1 class="text-5xl font-bold">Alle produkter</h1>
          <div class="text-sm text-gray-500" id="product-count"></div>
        </div>

        <div id="products-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <!-- Kort bliver genereret via JavaScript -->
        </div>
      </div>
    `;

    app.innerHTML = html;

    try {
      this.allProducts = await this.api.getProducts();
      this.renderProducts(this.allProducts);
    } catch (error) {
      console.error(error);
      document.getElementById('products-grid')!.innerHTML = `
        <p class="col-span-full text-center text-red-600 py-12">
          Kunne ikke hente produkter. Tjek at API'et kører på localhost:8081
        </p>`;
    }
  }

  private renderProducts(products: Product[]) {
    const container = document.getElementById('products-grid')!;
    container.innerHTML = '';

    document.getElementById('product-count')!.textContent = `${products.length} produkter`;

    products.forEach(product => {
      const card = createProductCard(product, (p) => {
        this.cart.addItem(p);
        this.showToast(`${p.name} tilføjet til kurven`);
      });
      container.appendChild(card);
    });
  }

  private showToast(message: string) {
    const toast = document.createElement('div');
    toast.className = "fixed bottom-6 right-6 bg-coffee-900 text-white px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3 z-50";
    toast.innerHTML = `✅ ${message}`;
    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), 2500);
  }
}