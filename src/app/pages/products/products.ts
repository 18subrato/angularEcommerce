import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Product } from '../../models/product';
import { CartService } from '../../services/cart';


@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-products',
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  loading = true;
  error = '';

  constructor(private http: HttpClient, private cart: CartService) {}

  ngOnInit(): void {
    this.http.get<Product[]>('https://fakestoreapi.com/products')
      .subscribe({
        next: (res) => { this.products = res; this.loading = false; },
        error: () => { this.error = 'Failed to load products'; this.loading = false; }
      });
  }

  add(p: Product) { 
    this.cart.add(p); 
  }
  remove(p: Product) { 
    this.cart.remove(p.id); 
  }
}
