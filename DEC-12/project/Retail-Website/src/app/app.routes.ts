
import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { Products } from './components/products/products';
import { ProductDetails } from './components/product-details/product-details';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Cart } from './components/cart/cart';

export const routes: Routes = [

  { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: 'home', component: Home },

  { path: 'products', component: Products },

  { path: 'products/:id', component: ProductDetails },

  { path: 'cart', component: Cart },

  { path: 'about', component: About },

  { path: 'contact', component: Contact },

  { path: '**', redirectTo: 'home' }

];
