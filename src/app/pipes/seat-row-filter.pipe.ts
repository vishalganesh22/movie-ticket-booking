import { Pipe, PipeTransform } from '@angular/core';
import { Seat } from '../models/seat.model';

@Pipe({
  name: 'seatRowFilter',
  standalone: true,
})
export class SeatRowFilterPipe implements PipeTransform {
  transform(seats: Seat[] | null, row: string): Seat[] {
    if (!seats) return [];
    return seats.filter((s) => s.row === row);
  }
}
