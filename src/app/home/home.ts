import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConferenceDetails } from '../conference-details/conference-details';

import { Conference } from '../Models/conference.models';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, ConferenceDetails],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  allConference = signal<Conference[]>([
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

  searchText = '';

  get filteredConferences(): Conference[] {
    return this.allConference().filter(c =>
      c.title.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  register(c: Conference) {
  if (c.nbParticipants < c.maxParticipants) {
    const updated = { ...c, nbParticipants: c.nbParticipants + 1 };

    this.allConference.update(conferences =>
      conferences.map(conf => (conf.id === c.id ? updated : conf))
    );

    if (this.selectedConference?.id === c.id) {
      this.selectedConference = updated;
    }
  }
}
  selectedConference: Conference | null = null;

selectConference(c: Conference) {
  this.selectedConference = c;
}
}