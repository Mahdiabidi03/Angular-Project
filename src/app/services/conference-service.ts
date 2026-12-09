
import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Conference } from '../Models/conference.models';

@Injectable({ providedIn: 'root' })
export class ConferenceService {

  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/conferences';

  // Fetch conferences and convert the Observable into a Signal
  private readonly _conferences = toSignal(
    this.http.get<Conference[]>(this.apiUrl).pipe(
      map(list => list.map(c => ({
        ...c,
        date: new Date(c.date)
      })))
    ),
    { initialValue: [] }
  );

  // Writable signal for local modifications
  private readonly conferencesState = signal<Conference[]>([]);

  // Expose conferences as a read-only signal
  readonly conferences = this.conferencesState.asReadonly();

  readonly searchText = signal('');

  // Filter conferences reactively
  readonly filteredConferences = computed(() => {
    const text = this.searchText().toLowerCase();

    return this.conferences().filter(c =>
      c.title.toLowerCase().includes(text)
    );
  });

  constructor() {
    this.http.get<Conference[]>(this.apiUrl).pipe(
      map(list => list.map(c => ({
        ...c,
        date: new Date(c.date)
      })))
    ).subscribe(list => this.conferencesState.set(list));
  }

  addParticipant(id: number): void {
    this.conferencesState.update(list =>
      list.map(c =>
        c.id === id
          ? { ...c, nbParticipants: c.nbParticipants + 1 }
          : c
      )
    );
  }

  addConference(data: Omit<Conference, 'id' | 'nbParticipants'>): void {
    const nextId = Math.max(
      0,
      ...this.conferences().map(c => c.id)
    ) + 1;

    this.conferencesState.update(list => [
      ...list,
      {
        ...data,
        id: nextId,
        nbParticipants: 0
      }
    ]);
  }
}
