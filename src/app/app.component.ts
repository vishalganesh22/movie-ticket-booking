import { Component } from '@angular/core';
import { SeatMapComponent } from './components/seat-map/seat-map.component';
import { BookingSummaryComponent } from './components/booking-summary/booking-summary.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SeatMapComponent, BookingSummaryComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {}
