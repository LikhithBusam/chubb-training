import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-product-list',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class ProductList {

showProducts = true;
products = [
    { id: 101, product : 'Laptop', price: '55000', Stock: 10 },
    { id: 102, product : 'Smartphone', price: '25000', Stock: 3 },
    { id: 103, product : 'Keyboard', price: '1500', Stock: 0 },
    { id: 104, product : 'Monitor', price: '12000', Stock: 15 },
    { id: 105, product : 'Mouse', price: '800', Stock: 2 }
  ];

selectProduct = 'Electronics';

toggleProducts() {
  this.showProducts = !this.showProducts;
}

changeProduct(product: string) {
  this.selectProduct = product;
}
deleteProduct(id: number) {
  this.products = this.products.filter(p => p.id !== id);
}
clearProducts() {
  this.products = [];
}

}
