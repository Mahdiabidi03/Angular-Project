import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConferenceService } from '../services/conference-service';

@Component({
  selector: 'app-conference-list',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  private readonly conferenceService = inject(ConferenceService);

  protected readonly searchText = this.conferenceService.searchText;
  protected readonly filteredConferences = this.conferenceService.filteredConferences;
}