// src/views/pages/ProductDetailPage.ts
import { ApiClient, Product } from '../../services/apiClient';
import { Cart } from '../../models/Cart';

export class ProductDetailPage {
  private api = new ApiClient();
  private cart = Cart.getInstance();
  private productId: string;

  constructor(productId: string) {
    this.productId = productId;
  }

  async render() {
    const app = document.getElementById('app')!;

    try {
      const product = await this.api.getProductById(this.productId);

      const html = `
        <div class="max-w-6xl mx-auto px-6 py-12">
          <button onclick="window.navigate('/products')" 
                  class="mb-8 flex items-center gap-2 text-coffee-800 hover:text-coffee-900">
            ← Tilbage til alle produkter
          </button>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <!-- Billede -->
            <div>
              <img 
                src="${product.image || 'https://picsum.photos/600/600?random=' + product.id}" 
                alt="${product.name}"
                class="w-full rounded-3xl shadow-xl"
              >
            </div>

            <!-- Info -->
            <div>
              <h1 class="text-5xl font-bold mb-4">${product.name}</h1>
              
              <div class="flex items-center gap-4 mb-6">
                <span class="text-4xl font-bold text-coffee-900">${product.price} DKK</span>
                ${product.roast ? `<span class="px-4 py-2 bg-amber-100 text-amber-900 rounded-full">${product.roast}</span>` : ''}
              </div>

              ${product.strength ? `
                <div class="mb-8">
                  <p class="text-sm uppercase tracking-widest mb-2">Styrke</p>
                  <div class="flex gap-2 text-3xl">
                    ${Array.from({ length: 5 }).map((_, i) => `
                      <span class="${i < product.strength! ? 'text-amber-500' : 'text-gray-300'}">★</span>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <div class="prose max-w-none mb-10">
                <p class="text-lg leading-relaxed">${product.description || 'En fantastisk kaffe fra Sunshine Coffee.'}</p>
              </div>

              <div class="flex gap-4">
                <button id="add-to-cart-btn"
                        class="flex-1 bg-coffee-900 hover:bg-coffee-800 text-white py-5 rounded-3xl text-lg font-semibold transition">
                  Tilføj til kurv
                </button>
                
                <button onclick="window.navigate('/checkout')"
                        class="flex-1 border-2 border-coffee-900 hover:bg-coffee-900 hover:text-white py-5 rounded-3xl text-lg font-semibold transition">
                  Gå til kassen
                </button>
              </div>
            </div>
          </div>
        </div>
      `;

      app.innerHTML = html;

      // Event listener til "Tilføj til kurv"
      document.getElementById('add-to-cart-btn')!.addEventListener('click', () => {
        this.cart.addItem(product);
        this.showToast(`${product.name} er tilføjet til kurven!`);
      });

    } catch (error) {
      console.error(error);
      app.innerHTML = `<p class="text-center py-20 text-red-600">Produktet blev ikke fundet.</p>`;
    }
  }

  private showToast(message: string) {
    const toast = document.createElement('div');
    toast.className = "fixed bottom-8 right-8 bg-green-700 text-white px-8 py-4 rounded-2xl shadow-2xl z-50";
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2800);
  }
}