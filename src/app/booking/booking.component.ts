import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BookingService } from '../booking.service';
import { ArtistsService } from '../artists.service';
import { RouterModule } from '@angular/router';
import { AgendaService } from '../agenda.service';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.scss'
})
export class BookingComponent {
  artists: any[] = [];
  selectedConcertId: string = '';
  seats: number = 1;
  message: string = '';
  lastBookedConcertId: string = '';

  constructor(
    public bookingService: BookingService,
    private artistsService: ArtistsService,
    private agendaService: AgendaService,
    public auth: AuthService
  ) {
    this.artists = this.artistsService.getArtists();
  }

  onSubmit() {
    if (!this.auth.isLoggedIn()) {
      this.showToast('Please log in to book. PS: Credentials are in the code.');
      return;
    }

    if (this.selectedConcertId && this.seats > 0) {
      this.bookingService.book(this.selectedConcertId, this.seats);

      const concert = this.artists.find(a => a.id == this.selectedConcertId);
      if (concert) {
        this.agendaService.addConcert({
          ...concert,
          seats: this.seats
        });
      }
      
      this.lastBookedConcertId = this.selectedConcertId;
      this.showToast(`Welcome ${this.auth.email}, your ticket is booked!`);
      this.seats = 1;
      this.selectedConcertId = '';
    }
  }

  showToast(message: string) {
    this.message = message;
    setTimeout(() => this.message = '', 10000);
  }

  isPopular(concertId: string): boolean {
    return !!concertId && this.bookingService.getSeats(concertId) > 50;
  }

  isSoldOut(concertId: string): boolean {
    return !!concertId && this.bookingService.getSeats(concertId) >= 10;
  }
}
