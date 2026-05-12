// src/models/Cart.ts
export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  image?: string;
  roast?: string;
  strength?: number;
}

export class Cart {
  private static instance: Cart;
  private items: CartItem[] = [];

  private constructor() {
    this.loadFromLocalStorage();
  }

  public static getInstance(): Cart {
    if (!Cart.instance) {
      Cart.instance = new Cart();
    }
    return Cart.instance;
  }

  addItem(product: Product, quantity: number = 1) {
    const existing = this.items.find(item => item.product.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({ product, quantity });
    }
    this.saveToLocalStorage();
  }

  removeItem(productId: string) {
    this.items = this.items.filter(item => item.product.id !== productId);
    this.saveToLocalStorage();
  }

  updateQuantity(productId: string, quantity: number) {
    const item = this.items.find(item => item.product.id === productId);
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.saveToLocalStorage();
    }
  }

  clear() {
    this.items = [];
    this.saveToLocalStorage();
  }

  getItems(): CartItem[] {
    return [...this.items];
  }

  getTotalItems(): number {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  getTotalPrice(): number {
    return this.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  private saveToLocalStorage() {
    localStorage.setItem('sunshine-cart', JSON.stringify(this.items));
  }

  private loadFromLocalStorage() {
    const saved = localStorage.getItem('sunshine-cart');
    if (saved) {
      this.items = JSON.parse(saved);
    }
  }
}