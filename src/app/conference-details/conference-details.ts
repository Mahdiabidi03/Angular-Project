import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConferenceService } from '../services/conference-service';
import { BookingService } from '../services/booking-service';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe, RouterLink],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  private readonly conferenceService = inject(ConferenceService);
  private readonly booking = inject(BookingService);

  readonly id = input.required<string>(); // vient de /conferences/:id

  protected readonly conference = computed(
    () => this.conferenceService.conferences().find(c => c.id === Number(this.id())) ?? null
  );

  protected readonly unavailable = computed(() => {
    const c = this.conference();
    return !c || c.nbParticipants >= c.maxParticipants || this.booking.isBooked(c.id);
  });
}