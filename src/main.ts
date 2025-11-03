import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { AppComponent } from './app/app.component';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';

import { SeatMapComponent } from './app/components/seat-map/seat-map.component';
import { BookingSummaryComponent } from './app/components/booking-summary/booking-summary.component';

const routes: Routes = [
  { path: '', redirectTo: 'seat-map', pathMatch: 'full' },
  { path: 'seat-map', component: SeatMapComponent },
  { path: 'booking-summary', component: BookingSummaryComponent },
];

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes), importProvidersFrom(HttpClientModule)],
}).catch((err) => console.error(err));
