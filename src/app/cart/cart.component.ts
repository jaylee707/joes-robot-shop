import { Component, signal } from '@angular/core';
import { CartItemComponent } from '../cart-item/cart-item.component';
import { IProduct } from '../product.model';
//import allProducts from '../products.json';
import { CartService } from '../cart.service';

@Component({
  selector: 'bot-cart',
  imports: [CartItemComponent],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})

export class CartComponent {
  //cartItems: IProduct[] = [allProducts[1], allProducts[3]];
  cartItems = signal<IProduct[]>([]);

  constructor(private cartService: CartService) {
    this.cartItems = this.cartService.cart;
  }
}
