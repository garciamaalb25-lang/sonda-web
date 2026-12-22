import { Component, inject, Input, OnInit, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Spot } from '../../interfaces/spot-list-response';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-spot-modal',
  styleUrl: './spot-modal.css',
  templateUrl: './spot-modal.html',
})
export class SpotModal implements OnInit {
  activeModal = inject(NgbActiveModal);
  @Input() spot: Spot | undefined;
  spotSaved = output<Spot>();

  spotForm = new FormGroup({
    zone_id: new FormControl(0),
    name: new FormControl(''),
    latitude: new FormControl(0),
    longitude: new FormControl(0),
    bottom_type: new FormControl('roca'),
    min_depth: new FormControl(0),
    max_depth: new FormControl(0),
    legal_status: new FormControl('permitido'),
    access_type: new FormControl('orilla'),
    species: new FormControl(''),
    description: new FormControl(''),
    validated: new FormControl(false),
  });

  ngOnInit(): void {
    if (this.spot) {
      this.spotForm.patchValue(this.spot);
    }
  }

  formSubmit() {
    this.spotSaved.emit({ ...this.spot, ...this.spotForm.value } as Spot);
    this.activeModal.close();
  }
}
