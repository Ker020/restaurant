import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface Order {
  items: any[];
  total: number;
  customer: any;
  orderId: string;
  status: string;
}

@Component({
  selector: 'app-order-confirmation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-confirmation.component.html',
  styleUrls: ['./order-confirmation.component.css']
})
export class OrderConfirmationComponent implements OnInit {
  order: Order | null = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const orderData = localStorage.getItem('lastOrder');
    if (orderData) {
      this.order = JSON.parse(orderData);
    } else {
      // If no order data, redirect to menu
      this.router.navigate(['/menu']);
    }
  }

  goToMenu(): void {
    this.router.navigate(['/menu']);
  }

  trackOrder(): void {
    this.router.navigate(['/track']);
  }
}
