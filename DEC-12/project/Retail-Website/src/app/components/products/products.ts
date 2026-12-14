
import { Component, OnInit, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { ProductService } from '../../services/product';
import { Product } from '../../models/product';

@Component({
  selector: 'app-products',
  imports: [RouterLink, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  // Store all products
  products = signal<Product[]>([]);

  // Loading state
  loading = signal(true);

  // Error message
  errorMessage = signal('');

  // Search input value
  searchTerm = '';

  // Selected category
  selectedCategory = 'all';

  // Get unique categories
  categories = computed(() => {

    return [...new Set(
      this.products().map(product => product.category)
    )];

  });

  // Filter products
  filteredProducts = computed(() => {

    const search = this.searchTerm.toLowerCase().trim();

    const category = this.selectedCategory;

    return this.products().filter(product => {

      const matchesSearch =
        product.title.toLowerCase().includes(search) ||
        product.description.toLowerCase().includes(search);

      const matchesCategory =
        category === 'all' || product.category === category;

      return matchesSearch && matchesCategory;

    });

  });

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.getProducts();
  }

  // Fetch products
  getProducts(): void {

    this.loading.set(true);

    this.productService.getProducts().subscribe({

      next: (data) => {
        this.products.set(data.products);
        this.loading.set(false);
      },

      error: (error) => {
        console.error('API Error:', error);
        this.errorMessage.set('Unable to load products.');
        this.loading.set(false);
      }

    });

  }

  // Clear filters
  clearFilters(): void {

    this.searchTerm = '';

    this.selectedCategory = 'all';

  }

}
