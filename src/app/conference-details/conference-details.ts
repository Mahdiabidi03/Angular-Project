import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Conference } from '../Models/conference.models';
import { BookingService } from '../services/booking-service';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  private readonly booking = inject(BookingService);

  conference = input<Conference | null>(null);

  protected readonly isBooked = computed(() => {
    const c = this.conference();
    return !!c && this.booking.isBooked(c.id);
  });

  protected readonly isFull = computed(() => {
    const c = this.conference();
    return !!c && c.nbParticipants >= c.maxParticipants;
  });

  register(c: Conference) {
    this.booking.book(c);
  }
}