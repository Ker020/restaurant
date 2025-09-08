import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  @Output() openRating = new EventEmitter<void>();
  @Output() openMenu = new EventEmitter<void>();
  @Output() openCart = new EventEmitter<void>();

  isDarkMode = false;

  constructor(private router: Router) {}

  goToCart() {
    this.router.navigate(['/cart']);
  }

  goToMenu() {
    this.router.navigate(['/menu']);
  }

  openRatingModal() {
    this.openRating.emit();
  }

  toggleDarkMode(event: Event): void {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.isDarkMode = isChecked;
    if (isChecked) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }
}
