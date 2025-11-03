import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Seat } from '../models/seat.model';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private selectedSeats = new BehaviorSubject<Seat[]>([]);
  selected$ = this.selectedSeats.asObservable();

  toggleSeat(seat: Seat) {
    const current = this.selectedSeats.value;
    const exists = current.find((s) => s.id === seat.id);

    if (exists) {
      this.selectedSeats.next(current.filter((s) => s.id !== seat.id));
    } else {
      this.selectedSeats.next([...current, seat]);
    }
  }

  clearSelection() {
    this.selectedSeats.next([]);
  }
}
