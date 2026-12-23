import { Component, inject, Input, OnInit, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SeaReport } from '../../interfaces/sea-report-list-response';
import { Zone } from '../../interfaces/zone-list-response';
import { ZoneService } from '../../services/zone-service';
import { Spot } from '../../interfaces/spot-list-response';
import { SpotService } from '../../services/spot-service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-sea-report-modal',
  styleUrl: './sea-report-modal.css',
  templateUrl: './sea-report-modal.html',
})
export class SeaReportModal implements OnInit {
  activeModal = inject(NgbActiveModal);
  private zoneService = inject(ZoneService);
  private spotService = inject(SpotService);
  @Input() seaReport: SeaReport | undefined;
  seaReportSaved = output<SeaReport>();
  zones = signal<Zone[]>([]);
  spots = signal<Spot[]>([]);

  seaReportForm = new FormGroup({
    zone_id: new FormControl<number | null>(null, Validators.required),
    spot_id: new FormControl<number | null>(null, Validators.required),
    date: new FormControl(''),
    visibility: new FormControl(0),
    water_temperature: new FormControl(0),
    wind_direction: new FormControl('N'),
    wave_height: new FormControl(0),
    comment: new FormControl(''),
  });

  ngOnInit(): void {
    this.zoneService.getAll().subscribe((response) => this.zones.set(response.data));
    this.spotService.getAll().subscribe((response) => this.spots.set(response.data));
    if (this.seaReport) {
      this.seaReportForm.patchValue(this.seaReport);
      this.seaReportForm.patchValue({ date: this.seaReport.date.slice(0, 10) });
    }
  }

  formSubmit() {
    this.seaReportSaved.emit({ ...this.seaReport, ...this.seaReportForm.value } as SeaReport);
    this.activeModal.close();
  }
}
