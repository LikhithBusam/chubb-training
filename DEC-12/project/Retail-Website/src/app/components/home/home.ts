
import { Component, OnInit, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TitleCasePipe } from '@angular/common';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';

@Component({
  selector: 'app-home',
  imports: [RouterLink, TitleCasePipe],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  products = signal<Product[]>([]);

  loading = signal(true);

  errorMessage = signal('');

  featuredProducts = computed(() => {
    return this.products().slice(0, 8);
  });

  categories = computed(() => {
    return [...new Set(
      this.products().map(product => product.category)
    )].slice(0, 6);
  });

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts(): void {

    this.loading.set(true);

    this.productService.getProducts().subscribe({

      next: (data) => {
        this.products.set(data.products);
        this.loading.set(false);
        console.log('Home Products:', this.products());
      },

      error: (error) => {
        console.error('Home API Error:', error);
        this.errorMessage.set('Unable to load featured products.');
        this.loading.set(false);
      }

    });

  }

}
