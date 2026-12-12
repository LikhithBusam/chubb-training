import { Routes } from '@angular/router';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';

export const routes: Routes = [

  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: Products },
  { path: 'product-details/:id/:name', component: ProductDetails },
  { path: 'product-details/:id', component: ProductDetails },
  { path: 'product-details', component: ProductDetails }


];