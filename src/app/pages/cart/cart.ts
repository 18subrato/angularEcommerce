import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Product } from '../../models/product';
import { CartService } from '../../services/cart';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-cart',
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartComponent implements OnInit {
  items: Product[] = [];

  constructor(private cart: CartService) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh() { this.items = this.cart.getItems(); }

  remove(id: number) {
    this.cart.remove(id);
    this.refresh();
  }

  clear() {
    this.cart.clear();
    this.refresh();
  }

  get total(): number {
    return this.items.reduce((sum, p) => sum + p.price, 0);
  }
}
