import { CommonModule, NgClass } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { SeatRowFilterPipe } from '../../pipes/seat-row-filter.pipe';

interface Seat {
  id: string;
  row: string;
  number: number;
  price: number;
  state: 'available' | 'selected' | 'reserved';
}

@Component({
  selector: 'app-seat-map',
  standalone: true,
  imports: [CommonModule, NgClass, SeatRowFilterPipe],
  templateUrl: './seat-map.component.html',
  styleUrls: ['./seat-map.component.scss'],
})
export class SeatMapComponent implements OnInit {
  rows = ['A', 'B', 'C', 'D', 'E'];
  seats: Seat[] = [];
  selectedSeats: Seat[] = [];
  totalCost = 0;
  showSummary = false;

  ngOnInit(): void {
    this.generateSeats();
  }

  generateSeats() {
    this.rows.forEach((row) => {
      for (let i = 1; i <= 10; i++) {
        this.seats.push({
          id: `${row}${i}`,
          row,
          number: i,
          price: 150,
          state: Math.random() < 0.2 ? 'reserved' : 'available',
        });
      }
    });
  }

  toggle(seat: Seat) {
    if (seat.state === 'reserved') return;
    seat.state = seat.state === 'selected' ? 'available' : 'selected';
    this.updateSelection();
  }

  updateSelection() {
    this.selectedSeats = this.seats.filter((s) => s.state === 'selected');
    this.totalCost = this.selectedSeats.reduce(
      (sum, seat) => sum + seat.price,
      0,
    );
  }

  get selectedSeatLabels(): string {
    return this.selectedSeats.map((s) => s.id).join(', ');
  }

  proceed() {
    if (this.selectedSeats.length === 0) return;
    this.showSummary = true;
  }

  confirmSelection() {
    this.selectedSeats.forEach((seat) => {
      const index = this.seats.findIndex((s) => s.id === seat.id);
      if (index !== -1) {
        this.seats[index].state = 'reserved';
      }
    });

    this.selectedSeats = [];
    this.totalCost = 0;
    this.showSummary = false;

    alert('Seats confirmed successfully!');
  }
}
