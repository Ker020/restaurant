import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartItem, Product, ProductService } from '../../services/product.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  cartItems!: CartItem[];
  isDarkMode: boolean = false;

  private productService = inject(ProductService);
  private router = inject(Router);

  constructor() {
    this.updateCart();
  }

  get totalPrice(): number {
    return this.cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }

  updateCart(): void {
    this.cartItems = this.productService.getCartItems();
  }

  increaseQuantity(product: Product): void {
    this.productService.addToCart(product);
    this.updateCart();
  }

  decreaseQuantity(product: Product): void {
    this.productService.removeFromCart(product);
    this.updateCart();
  }

  removeFromCart(product: Product): void {
    // Remove the entire item from cart by calling service's removeFromCart for each quantity
    const item = this.cartItems.find(item => item.product.id === product.id);
    if (item) {
      for (let i = 0; i < item.quantity; i++) {
        this.productService.removeFromCart(product);
      }
    }
    this.updateCart();
  }

  navigateToMenu(): void {
    this.router.navigate(['/menu']);
  }

  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark-mode');
  }
}


