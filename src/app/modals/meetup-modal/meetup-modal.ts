import { Component, inject, Input, OnInit, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Meetup } from '../../interfaces/meetup-list-response';
import { Spot } from '../../interfaces/spot-list-response';
import { SpotService } from '../../services/spot-service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-meetup-modal',
  styleUrl: './meetup-modal.css',
  templateUrl: './meetup-modal.html',
})
export class MeetupModal implements OnInit {
  activeModal = inject(NgbActiveModal);
  private spotService = inject(SpotService);
  @Input() meetup: Meetup | undefined;
  meetupSaved = output<Meetup>();
  spots = signal<Spot[]>([]);

  meetupForm = new FormGroup({
    spot_id: new FormControl<number | null>(null, Validators.required),
    title: new FormControl(''),
    date_time: new FormControl(''),
    max_participants: new FormControl(2),
    min_level: new FormControl('principiante'),
    status: new FormControl('abierta'),
    meeting_point: new FormControl(''),
    description: new FormControl(''),
  });

  ngOnInit(): void {
    this.spotService.getAll().subscribe((response) => this.spots.set(response.data));
    if (this.meetup) {
      this.meetupForm.patchValue(this.meetup);
      this.meetupForm.patchValue({ date_time: this.meetup.date_time.slice(0, 16) });
    }
  }

  formSubmit() {
    this.meetupSaved.emit({ ...this.meetup, ...this.meetupForm.value } as Meetup);
    this.activeModal.close();
  }
}
