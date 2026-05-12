// src/services/apiClient.ts
export class ApiClient {
  private baseUrl = 'http://localhost:8081';

  async getProducts(): Promise<Product[]> {
    const res = await fetch(`${this.baseUrl}/products`);
    if (!res.ok) throw new Error('Kunne ikke hente produkter');
    return res.json();
  }

  async getProductById(id: string): Promise<Product> {
    const res = await fetch(`${this.baseUrl}/products/${id}`);
    if (!res.ok) throw new Error('Produkt ikke fundet');
    return res.json();
  }

  async signIn(email: string, password: string): Promise<any> {
    const form = new URLSearchParams();
    form.append('email', email);
    form.append('password', password);

    const res = await fetch(`${this.baseUrl}/sign-in`, {
      method: 'POST',
      body: form,
    });

    if (!res.ok) throw new Error('Forkert email eller adgangskode');
    return res; // API returnerer ingen body ifølge dokumentationen
  }

  async signUp(email: string, password: string): Promise<any> {
    const form = new URLSearchParams();
    form.append('email', email);
    form.append('password', password);

    const res = await fetch(`${this.baseUrl}/sign-up`, {
      method: 'POST',
      body: form,
    });

    if (!res.ok) throw new Error('Kunne ikke oprette bruger');
    return res;
  }
}

// Eksporter Product interface også her (så alle kan importere det nemt)
export interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  image?: string;
  roast?: string;
  strength?: number;
}