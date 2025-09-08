import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartItem, ProductService } from '../../services/product.service';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css']
})
export class OrderComponent {
  cartItems: CartItem[];
  totalPrice: number;
  orderDetails = {
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: ''
  };

  private productService = inject(ProductService);
  private router = inject(Router);

  constructor() {
    this.cartItems = this.productService.getCartItems();
    this.totalPrice = this.productService.getTotalPrice();
  }

  placeOrder(): void {
    if (this.isFormValid()) {
      // In a real app, you would send this to a backend
      const order = {
        items: this.cartItems,
        total: this.totalPrice,
        customer: this.orderDetails,
        orderId: Math.random().toString(36).substr(2, 9).toUpperCase(),
        status: 'confirmed'
      };

      // Store order in localStorage for demo purposes
      localStorage.setItem('lastOrder', JSON.stringify(order));

      // Clear cart
      this.productService.clearCart();

      // Navigate to confirmation
      this.router.navigate(['/confirm']);
    } else {
      alert('Please fill in all required fields.');
    }
  }

  isFormValid(): boolean {
    return !!(
      this.orderDetails.name &&
      this.orderDetails.email &&
      this.orderDetails.phone &&
      this.orderDetails.address &&
      this.orderDetails.city &&
      this.orderDetails.zipCode
    );
  }
}
