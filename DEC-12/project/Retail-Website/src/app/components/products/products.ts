
import { Component, OnInit, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';

@Component({
  selector: 'app-products',
  imports: [RouterLink],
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
  searchTerm = signal('');

  // Selected category
  selectedCategory = signal('all');

  // Get unique categories from products
  categories = computed(() => {

    return [...new Set(
      this.products().map(product => product.category)
    )];

  });

  // Filter products based on search and category
  filteredProducts = computed(() => {

    const search = this.searchTerm().toLowerCase().trim();

    const category = this.selectedCategory();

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

  // Fetch products from API
  getProducts(): void {

    this.loading.set(true);

    this.productService.getProducts().subscribe({

      next: (data) => {

        this.products.set(data.products);

        this.loading.set(false);

        console.log('Total Products:', this.products().length);

      },

      error: (error) => {

        console.error('API Error:', error);

        this.errorMessage.set('Unable to load products.');

        this.loading.set(false);

      }

    });

  }

  // Search products
  onSearch(event: Event): void {

    const value = (event.target as HTMLInputElement).value;

    this.searchTerm.set(value);

  }

  // Filter by category
  onCategoryChange(event: Event): void {

    const value = (event.target as HTMLSelectElement).value;

    this.selectedCategory.set(value);

  }

  // Clear search and category
  clearFilters(): void {

    this.searchTerm.set('');

    this.selectedCategory.set('all');

  }

}
