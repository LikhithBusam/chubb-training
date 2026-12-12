
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'https://dummyjson.com/products';

  constructor(private http: HttpClient) {}

  // Get all products
  getProducts(): Observable<{ products: Product[]; total: number }> {

    return this.http.get<{ products: Product[]; total: number }>(
      `${this.apiUrl}?limit=194`
    );

  }

  // Get individual product using ID
  getProductById(id: number): Observable<Product> {

    return this.http.get<Product>(`${this.apiUrl}/${id}`);

  }

}
