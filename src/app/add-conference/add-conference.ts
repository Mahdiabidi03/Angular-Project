import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ConferenceService } from '../services/conference-service';

@Component({
  selector: 'app-add-conference',
  imports: [ReactiveFormsModule],
  templateUrl: './add-conference.html',
  styleUrl: './add-conference.css',
})
export class AddConference {
  private readonly conferenceService = inject(ConferenceService);

  protected readonly form = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(10)],
    }),
    place: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    maxParticipants: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(1),
    ]),
    date: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  protected readonly status = toSignal(this.form.statusChanges, {
    initialValue: this.form.status,
  });

  submit() {
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    this.conferenceService.addConference({
      title: v.title,
      description: v.description,
      place: v.place,
      maxParticipants: v.maxParticipants!,
      date: new Date(v.date),
    });
    this.form.reset();
  }
}