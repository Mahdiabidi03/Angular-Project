import { Injectable, signal, computed } from '@angular/core';
import { Conference } from '../Models/conference.models';

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  private readonly _conferences = signal<Conference[]>([
    {
      id: 1,
      title: 'Angular Conference',
      description: 'Conference about Angular',
      date: new Date('2026-12-15'),
      place: 'Tunis',
      maxParticipants: 50,
      nbParticipants: 25
    },
    {
      id: 2,
      title: 'Web Development',
      description: 'Web development conference',
      date: new Date('2026-12-20'),
      place: 'Sousse',
      maxParticipants: 30,
      nbParticipants: 25
    },
    {
      id: 3,
      title: 'Data Science',
      description: 'Data Science conference',
      date: new Date('2026-12-25'),
      place: 'Ariana',
      maxParticipants: 40,
      nbParticipants: 40
    }
  ]);

  readonly conferences = this._conferences.asReadonly();
  readonly searchText = signal('');

  readonly filteredConferences = computed(() => {
    const text = this.searchText().toLowerCase();
    return this._conferences().filter(c => c.title.toLowerCase().includes(text));
  });

  addParticipant(id: number) {
    this._conferences.update(list =>
      list.map(c =>
        c.id === id && c.nbParticipants < c.maxParticipants
          ? { ...c, nbParticipants: c.nbParticipants + 1 }
          : c
      )
    );
  }
  addConference(data: Omit<Conference, 'id' | 'nbParticipants'>) {
  const nextId = Math.max(0, ...this._conferences().map(c => c.id)) + 1;
  this._conferences.update(list => [...list, { ...data, id: nextId, nbParticipants: 0 }]);
}
}