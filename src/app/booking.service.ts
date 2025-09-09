import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

booking = signal<{[concertID: string]: number}>({});

book(concertID: string, seats: number) {
  
  const current = this.booking()[concertID] || 0;
  this.booking.update(res=> ({...res, [concertID]: current + seats}));
  }

getSeats(concertID:string): number {
  return this.booking()[concertID]|| 0;
  }

}
