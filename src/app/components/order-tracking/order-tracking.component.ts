import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-order-tracking',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-tracking.component.html',
  styleUrls: ['./order-tracking.component.css']
})
export class OrderTrackingComponent implements OnInit {
  orderId: string | null = null;
  status: string = 'Preparing';
  statuses: string[] = ['Preparing', 'Cooking', 'Ready', 'Out for Delivery', 'Delivered'];
  statusIndex: number = 0;
  intervalId: any;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const orderData = localStorage.getItem('lastOrder');
    if (orderData) {
      const order = JSON.parse(orderData);
      this.orderId = order.orderId;
      this.status = order.status || 'Preparing';
      this.statusIndex = this.statuses.indexOf(this.status);
      this.simulateStatusUpdates();
    } else {
      this.router.navigate(['/menu']);
    }
  }

  simulateStatusUpdates(): void {
    this.intervalId = setInterval(() => {
      if (this.statusIndex < this.statuses.length - 1) {
        this.statusIndex++;
        this.status = this.statuses[this.statusIndex];
      } else {
        clearInterval(this.intervalId);
      }
    }, 5000); // Update status every 5 seconds
  }

  goToMenu(): void {
    this.router.navigate(['/menu']);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
