import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ConferenceService } from '../services/conference-service';

@Component({
  selector: 'app-conference-form',
  imports: [FormsModule],
  templateUrl: './conference-form.html',
  styleUrl: './conference-form.css',
})
export class ConferenceForm {
  private readonly conferenceService = inject(ConferenceService);
  private readonly router = inject(Router);

  protected form = {
    title: '',
    description: '',
    date: '',
    place: '',
    maxParticipants: 50,
  };

  submit() {
    this.conferenceService.addConference({
      title: this.form.title,
      description: this.form.description,
      date: new Date(this.form.date),
      place: this.form.place,
      maxParticipants: this.form.maxParticipants,
    });
    this.router.navigate(['/admin']);
  }
}