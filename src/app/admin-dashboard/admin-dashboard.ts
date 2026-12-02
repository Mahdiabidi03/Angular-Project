import { Component, computed, inject } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { ConferenceService } from '../services/conference-service';
import { BookingService } from '../services/booking-service';

@Component({
  selector: 'app-admin-dashboard',
  imports: [DatePipe, DecimalPipe],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard {
  private readonly conferenceService = inject(ConferenceService);
  protected readonly booking = inject(BookingService);

  protected readonly conferences = this.conferenceService.conferences;

  protected readonly totalParticipants = computed(() =>
    this.conferences().reduce((sum, c) => sum + c.nbParticipants, 0)
  );
  protected readonly totalPlaces = computed(() =>
    this.conferences().reduce((sum, c) => sum + c.maxParticipants, 0)
  );
  protected readonly fullCount = computed(
    () => this.conferences().filter(c => c.nbParticipants >= c.maxParticipants).length
  );
}