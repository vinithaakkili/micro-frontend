import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { ProductComponent } from './product/product.component';
import { Product } from './product';

export const appRoutes: Routes = [
  { path: '', redirectTo: '/product', pathMatch: 'full' },
  { path: 'product', component: ProductComponent }
];

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'SandBrix Electrical Appliance';

  prodList: Product[] = [];
  model: Product = new Product();

  addProduct() {
    this.prodList.push({ ...this.model });
    this.model = new Product();
  }

  deleteProduct(index: number) {
    this.prodList.splice(index, 1);
  }
}
