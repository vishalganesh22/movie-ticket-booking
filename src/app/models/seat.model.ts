export type SeatState = 'available' | 'reserved' | 'selected';

export interface Seat {
  id: string;
  row: string;
  number: number;
  price: number;
  state: SeatState;
}

export interface ScreenConfig {
  rows: string[];
  seatsPerRow: number;
}
