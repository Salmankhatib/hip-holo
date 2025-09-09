import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgendaService } from '../agenda.service';
import { RouterModule } from '@angular/router';
import { BookingService } from '../booking.service';

@Component({
  selector: 'app-agenda',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './agenda.component.html',
  styleUrls: ['./agenda.component.scss']
})
export class AgendaComponent {

  bookedEvents: any[] = [];

  constructor(
    private agendaService: AgendaService,
    private bookingService: BookingService
  ) {
    this.agendaService.agenda$.subscribe(a => this.bookedEvents = a);
  }

  isPopular(concertId: string | number): boolean {
    return this.bookingService.getSeats(String(concertId)) > 5;
  }
}
