import { Component, HostListener } from '@angular/core';
import { ArtistsService } from '../artists.service';
import { AgendaService } from '../agenda.service';
import { BookingService } from '../booking.service';
import { LandingNavbarComponent } from '../landing-navbar/landing-navbar.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FooterComponent } from "../footer/footer.component";

@Component({
  selector: 'app-artists',
  imports: [CommonModule, RouterModule],
  templateUrl: './artists.component.html',
  styleUrl: './artists.component.scss'
})
export class ArtistsComponent {

  ListArtists: any[] = [];

  constructor(
    private Artists: ArtistsService,
    private agenda: AgendaService,
    public bookingService: BookingService
  ) {}

  ngOnInit(): void {
    this.ListArtists = this.Artists.ListArtists;
  }

  addToAgenda(artist: any) {
    this.agenda.addConcert(artist);
  }

  @HostListener('window:scroll', ['$event'])
onScroll() {
  const scroll = window.scrollY;
  const cards = document.querySelectorAll('.concert-card') as NodeListOf<HTMLElement>;
  cards.forEach((card, index) => {
    const bg = card.querySelector('.concert-bg') as HTMLElement;
    const info = card.querySelector('.concert-info') as HTMLElement;

    if (bg) bg.style.transform = `translateY(${scroll * 0.03}px)`; // fond plus lent
    if (info) info.style.transform = `translateY(${scroll * 0.07}px)`; // texte plus rapide
  });
}

getArtistDescription(name: string): string {
  const descriptions: {[key: string]: string} = {
    "THE NOTORIUS  B.I.G": "Step into the legend's world! Witness THE NOTORIUS B.I.G perform live through a stunning holographic show, reliving hip-hop history in an unforgettable night.",
    "BIG PUN": "Feel the energy of BIG PUN like never before! His iconic voice and unmatched flow will transport you straight into the heart of classic hip-hop.",
    "BIG L": "Experience the return of the rhyme god! BIG L’s hologram performance delivers punchlines and vibes that will leave you breathless and craving more."
  };
  return descriptions[name] || "An amazing artist performing live for you!";
}
}
