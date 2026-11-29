import { Injectable, inject, signal, computed } from '@angular/core';
import { Conference } from '../Models/conference.models';
import { ConferenceService } from './conference-service';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly conferenceService = inject(ConferenceService);
  private readonly _bookedIds = signal<number[]>([]);

  readonly bookedConferences = computed(() =>
    this.conferenceService.conferences().filter(c => this._bookedIds().includes(c.id))
  );
  readonly bookedCount = computed(() => this._bookedIds().length);

  isBooked(id: number): boolean {
    return this._bookedIds().includes(id);
  }

  book(c: Conference) {
    const current = this.conferenceService.conferences().find(x => x.id === c.id);
    if (!current || current.nbParticipants >= current.maxParticipants || this.isBooked(c.id)) {
      return;
    }
    this.conferenceService.addParticipant(c.id);
    this._bookedIds.update(ids => [...ids, c.id]);
  }
}