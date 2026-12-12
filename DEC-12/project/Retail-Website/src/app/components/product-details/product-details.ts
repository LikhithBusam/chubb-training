
import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { ProductService } from '../../services/product';
import { CartService } from '../../services/cart';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {

  product = signal<Product | null>(null);

  loading = signal(true);

  errorMessage = signal('');

  cartMessage = signal('');

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private location: Location,
    private cartService: CartService
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    console.log('Selected Product ID:', id);

    this.productService.getProductById(id).subscribe({

      next: (data) => {

        this.product.set(data);

        this.loading.set(false);

      },

      error: (error) => {

        console.error('Product Details Error:', error);

        this.errorMessage.set('Unable to load product details.');

        this.loading.set(false);

      }

    });

  }

  goBack(): void {

    this.location.back();

  }

  addToCart(): void {

    const currentProduct = this.product();

    if (currentProduct) {

      this.cartService.addToCart(currentProduct);

      this.cartMessage.set('Product added to cart successfully!');

    }

  }

}
