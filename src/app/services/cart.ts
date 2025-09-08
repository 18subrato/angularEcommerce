import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private storageKey = 'cart';

  getItems(): Product[] {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    } catch {
      return [];
    }
  }


  add(item: Product) {
    const items = this.getItems();
    if (!items.find(p => p.id === item.id)) {
      items.push(item);
      localStorage.setItem(this.storageKey, JSON.stringify(items));
    }
  }

  remove(id: number) {
    const items = this.getItems().filter(p => p.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  clear() {
    localStorage.removeItem(this.storageKey);
  }
}
