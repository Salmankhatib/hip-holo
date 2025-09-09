import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ArtistsService {

ListArtists = [
  { id: 1, name: 'THE NOTORIUS  B.I.G', date: '02/09/2025', time: '8:00pm', poster: 'https://static01.nyt.com/images/2021/03/03/arts/01biggie/01biggie-mediumSquareAt3X.jpg' },
  { id: 2, name: 'BIG PUN', date: '03/09/2025', time: '8:00pm', poster : 'https://shop.jonathanmannion.com/cdn/shop/files/39.BIGPUN_grande.png?v=1697489518' },
  { id: 3, name: 'BIG L', date : '04/09:2025', time: '8:00pm' , poster : 'https://i.pinimg.com/736x/b9/db/7b/b9db7bed48080e03248e22c8993118f0.jpg' },
];
  constructor() { }

  getArtists() {
    return this.ListArtists;
  }
}
