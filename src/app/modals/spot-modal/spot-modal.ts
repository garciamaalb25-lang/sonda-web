import { Component, inject, Input, OnInit, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Spot } from '../../interfaces/spot-list-response';
import { Zone } from '../../interfaces/zone-list-response';
import { ZoneService } from '../../services/zone-service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-spot-modal',
  styleUrl: './spot-modal.css',
  templateUrl: './spot-modal.html',
})
export class SpotModal implements OnInit {
  activeModal = inject(NgbActiveModal);
  private zoneService = inject(ZoneService);
  @Input() spot: Spot | undefined;
  spotSaved = output<Spot>();
  zones = signal<Zone[]>([]);

  spotForm = new FormGroup({
    zone_id: new FormControl<number | null>(null, Validators.required),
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
    this.zoneService.getAll().subscribe((response) => this.zones.set(response.data));
    if (this.spot) {
      this.spotForm.patchValue(this.spot);
    }
  }

  formSubmit() {
    this.spotSaved.emit({ ...this.spot, ...this.spotForm.value } as Spot);
    this.activeModal.close();
  }
}
