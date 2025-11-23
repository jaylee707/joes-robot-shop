import { Component, signal, input } from '@angular/core';
import { IProduct } from '../product.model';
import { CurrencyPipe, NgClass } from '@angular/common';
import { CartService } from '../cart.service';

@Component({
  selector: 'bot-cart-item',
  imports: [CurrencyPipe, NgClass],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.css',
})

export class CartItemComponent {
  //product: IProduct;  
  product = input.required<IProduct>();
  //availableInventory = signal(3);

  constructor(private cartService: CartService) {

  }

  getImageUrl(product: IProduct) {
    return '/images/robot-parts/' + product.imageName;
  }

  removeFromCart() {
    //setTimeout(() => this.availableInventory.set(2), 3000); 
    //setTimeout(() => this.availableInventory.update((p) => p + 1), 300); 
    //product.name += ' (Added to cart)';
    this.cartService.removeFromCart(this.product());
  }

  getPriceCssClass() {
    return {strikethrough: this.product().discount > 0};
  }
}
