import { Component, HostListener } from '@angular/core';
import { LandingNavbarComponent } from '../landing-navbar/landing-navbar.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FooterComponent } from "../footer/footer.component";
import { ArtistsComponent } from "../artists/artists.component";

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss'],
  imports: [LandingNavbarComponent, CommonModule, RouterModule, FooterComponent, ArtistsComponent]
})
export class LandingComponent {

}