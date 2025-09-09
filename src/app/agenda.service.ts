import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AgendaService {

  private agendaSubject = new BehaviorSubject<any[]>([]);
  
  agenda$ = this.agendaSubject.asObservable();

  addConcert(concert: any) {
    const current = this.agendaSubject.value;
    if (!current.find(c => c.id === concert.id)) {
      this.agendaSubject.next([...current, concert]);
    }
  }

  removeConcert(concertId: number) {
    const current = this.agendaSubject.value.filter(c => c.id !== concertId);
    this.agendaSubject.next(current);
  }
}