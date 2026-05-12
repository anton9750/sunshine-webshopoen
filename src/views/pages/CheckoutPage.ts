// src/views/pages/CheckoutPage.ts
import { Cart } from '../../models/Cart';
import { Navbar } from '../components/navbar';

export class CheckoutPage {
  private cart = Cart.getInstance();

  async render() {
    const app = document.getElementById('app')!;
    const cartItems = this.cart.getItems();

    if (cartItems.length === 0) {
      app.innerHTML = `
        <div class="max-w-2xl mx-auto px-6 py-20 text-center">
          <h2 class="text-4xl font-bold mb-4">Din kurv er tom</h2>
          <p class="text-lg mb-8">Tilføj nogle lækre kaffer før du går til kassen</p>
          <button onclick="window.navigate('/products')" 
                  class="bg-coffee-900 text-white px-10 py-4 rounded-2xl text-lg font-medium">
            Se produkter
          </button>
        </div>
      `;
      new Navbar().render();
      return;
    }

    const total = this.cart.getTotalPrice();

    const html = `
      <div class="max-w-7xl mx-auto px-6 py-12">
        <div class="flex justify-between items-center mb-10">
          <h1 class="text-5xl font-bold">Checkout</h1>
          <button onclick="window.navigate('/products')" 
                  class="text-coffee-700 hover:text-coffee-900 font-medium">
            ← Fortsæt shopping
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <!-- Venstre: Ordreoversigt -->
          <div>
            <h2 class="text-2xl font-semibold mb-6">Din ordre</h2>
            <div id="cart-items" class="space-y-6 mb-8"></div>

            <div class="border-t pt-6">
              <div class="flex justify-between text-xl font-semibold">
                <span>Total</span>
                <span>${total} DKK</span>
              </div>
            </div>

            <button onclick="window.navigate('/products')" 
                    class="mt-6 w-full border border-coffee-900 py-4 rounded-2xl hover:bg-coffee-50 transition">
              Tilføj flere produkter
            </button>
          </div>

          <!-- Højre: Leverings- og betalingsformular -->
          <div>
            <h2 class="text-2xl font-semibold mb-6">Leveringsoplysninger</h2>
            
            <form id="checkout-form" class="space-y-6">
              <div>
                <label class="block text-sm font-medium mb-2">Fulde navn *</label>
                <input type="text" id="fullName" required
                       class="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-coffee-900">
              </div>

              <div>
                <label class="block text-sm font-medium mb-2">Email *</label>
                <input type="email" id="email" required
                       class="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-coffee-900">
              </div>

              <div>
                <label class="block text-sm font-medium mb-2">Adresse *</label>
                <input type="text" id="address" required
                       class="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-coffee-900">
              </div>

              <div class="grid grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium mb-2">Postnummer *</label>
                  <input type="text" id="zipCode" required
                         class="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-coffee-900">
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2">By *</label>
                  <input type="text" id="city" required
                         class="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-coffee-900">
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium mb-2">Telefon *</label>
                <input type="tel" id="phone" required
                       class="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-coffee-900">
              </div>

              <button type="submit"
                      class="w-full bg-coffee-900 hover:bg-coffee-800 text-white py-6 rounded-3xl text-xl font-semibold transition mt-8">
                Betal nu — ${total} DKK
              </button>
            </form>
          </div>
        </div>
      </div>
    `;

    app.innerHTML = html;
    new Navbar().render();

    this.renderCartItems();

    // Formular validering + submit
    const form = document.getElementById('checkout-form') as HTMLFormElement;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit();
    });
  }

  private renderCartItems() {
    const container = document.getElementById('cart-items')!;
    const items = this.cart.getItems();

    container.innerHTML = items.map(item => `
      <div class="flex gap-6 bg-white p-6 rounded-3xl">
        <img src="${item.product.image || 'https://picsum.photos/80'}" 
             class="w-20 h-20 object-cover rounded-2xl">
        <div class="flex-1">
          <h4 class="font-semibold">${item.product.name}</h4>
          <p class="text-sm text-gray-600">${item.product.roast || ''}</p>
          <p class="text-sm mt-1">${item.quantity} × ${item.product.price} DKK</p>
        </div>
        <div class="text-right font-semibold">
          ${item.quantity * item.product.price} DKK
        </div>
      </div>
    `).join('');
  }

  private handleSubmit() {
    const form = document.getElementById('checkout-form') as HTMLFormElement;
    
    if (!form.checkValidity()) {
      alert("Udfyld venligst alle påkrævede felter");
      return;
    }

    // Simuleret ordre bekræftelse
    const orderNumber = Math.floor(100000 + Math.random() * 900000);

    const successHTML = `
      <div class="max-w-md mx-auto text-center py-20 px-6">
        <div class="text-7xl mb-6">🎉</div>
        <h2 class="text-4xl font-bold mb-4">Tak for dit køb!</h2>
        <p class="text-xl mb-8">Din ordre er modtaget</p>
        <p class="text-coffee-800 mb-2">Ordrenummer: <strong>#${orderNumber}</strong></p>
        <p class="mb-10">Vi sender en bekræftelse til din email snarest.</p>
        
        <button onclick="window.navigate('/')" 
                class="bg-coffee-900 text-white px-12 py-5 rounded-3xl text-lg font-medium">
          Tilbage til forsiden
        </button>
      </div>
    `;

    document.getElementById('app')!.innerHTML = successHTML;
    this.cart.clear(); // Tøm kurven efter køb
  }
}