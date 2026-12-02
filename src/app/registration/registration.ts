import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ConferenceService } from '../services/conference-service';
import { BookingService } from '../services/booking-service';

@Component({
  selector: 'app-registration',
  imports: [DatePipe, RouterLink],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class Registration {
  private readonly conferenceService = inject(ConferenceService);
  private readonly booking = inject(BookingService);
  private readonly router = inject(Router);

  readonly id = input.required<string>(); // vient de /inscription/:id

  protected readonly conference = computed(
    () => this.conferenceService.conferences().find(c => c.id === Number(this.id())) ?? null
  );

  protected readonly isBooked = computed(() => {
    const c = this.conference();
    return !!c && this.booking.isBooked(c.id);
  });

  protected readonly isFull = computed(() => {
    const c = this.conference();
    return !!c && c.nbParticipants >= c.maxParticipants;
  });

  confirm() {
    const c = this.conference();
    if (!c) return;
    this.booking.book(c); // appelle addParticipant(c.id) : incrémente la bonne conférence
    this.router.navigate(['/conferences']);
  }
}