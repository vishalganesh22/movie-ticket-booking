import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { BookingService } from '../../services/booking.service';
import { Seat } from '../../models/seat.model';

@Component({
  selector: 'app-booking-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booking-summary.component.html',
  styleUrls: ['./booking-summary.component.scss'],
})
export class BookingSummaryComponent implements OnInit {
  selectedSeats: Seat[] = [];
  totalCost = 0;

  constructor(
    private booking: BookingService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.booking.selected$.subscribe((seats) => {
      this.selectedSeats = seats;
      this.totalCost = seats.reduce((sum, s) => sum + s.price, 0);
    });
  }

  backToSeats() {
    this.router.navigate(['/seat-map']);
  }

  confirmBooking() {
    alert('Booking confirmed!');
    this.booking.clearSelection();
    this.router.navigate(['/seat-map']);
  }
}
