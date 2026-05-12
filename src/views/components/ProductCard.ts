// src/views/components/ProductCard.ts
import { Product } from '../../services/apiClient';
import { Cart } from '../../models/Cart';

export function createProductCard(product: Product, onAddToCart: (product: Product) => void): HTMLElement {
  const card = document.createElement('div');
  card.className = `
    bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl 
    transition-all duration-300 group
  `;

  card.innerHTML = `
    <div class="relative">
      <img 
        src="${product.image || 'https://picsum.photos/300/200?random=' + product.id}" 
        alt="${product.name}"
        class="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
      >
      ${product.roast ? `
        <div class="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-xs font-medium">
          ${product.roast}
        </div>
      ` : ''}
    </div>
    
    <div class="p-6">
      <h3 class="font-semibold text-xl mb-2 line-clamp-2">${product.name}</h3>
      
      <div class="flex justify-between items-center mb-4">
        <span class="text-2xl font-bold text-coffee-900">${product.price} DKK</span>
        ${product.strength ? `
          <div class="flex gap-1">
            ${Array.from({ length: 5 }).map((_, i) => `
              <span class="text-lg ${i < (product.strength || 0) ? 'text-amber-500' : 'text-gray-300'}">★</span>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <button 
        onclick="event.stopImmediatePropagation();"
        class="w-full bg-coffee-900 hover:bg-coffee-800 text-white py-4 rounded-2xl font-medium transition-all active:scale-95">
        Tilføj til kurv
      </button>
    </div>
  `;

  // Tilføj klik på hele kortet (går til detaljeside)
  card.addEventListener('click', (e) => {
    if (!(e.target as HTMLElement).closest('button')) {
      window.navigate(`/product/${product.id}`);
    }
  });

  // Tilføj til kurv knap
  const addBtn = card.querySelector('button')!;
  addBtn.addEventListener('click', (e) => {
    e.stopImmediatePropagation();
    onAddToCart(product);
  });

  return card;
}