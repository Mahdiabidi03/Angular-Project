import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConferenceDetails } from '../conference-details/conference-details';
import { Conference } from '../Models/conference.models';
import { ConferenceService } from '../services/conference-service';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, ConferenceDetails],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  private readonly conferenceService = inject(ConferenceService);

  protected readonly searchText = this.conferenceService.searchText;
  protected readonly filteredConferences = this.conferenceService.filteredConferences;

  private readonly selectedId = signal<number | null>(null);

  protected readonly selectedConference = computed(
    () => this.conferenceService.conferences().find(c => c.id === this.selectedId()) ?? null
  );

  selectConference(c: Conference) {
    this.selectedId.set(c.id);
  }
}