import { Component, inject, Input, OnInit, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Tide } from '../../interfaces/tide-list-response';
import { Forecast } from '../../interfaces/forecast-list-response';
import { ForecastService } from '../../services/forecast-service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-tide-modal',
  styleUrl: './tide-modal.css',
  templateUrl: './tide-modal.html',
})
export class TideModal implements OnInit {
  activeModal = inject(NgbActiveModal);
  private forecastService = inject(ForecastService);
  @Input() tide: Tide | undefined;
  tideSaved = output<Tide>();
  forecasts = signal<Forecast[]>([]);

  tideForm = new FormGroup({
    forecast_id: new FormControl<number | null>(null, Validators.required),
    type: new FormControl('pleamar'),
    time: new FormControl(''),
    height: new FormControl(0),
  });

  ngOnInit(): void {
    this.forecastService.getAll().subscribe((response) => this.forecasts.set(response.data));
    if (this.tide) {
      this.tideForm.patchValue(this.tide);
      this.tideForm.patchValue({ time: this.tide.time.slice(0, 5) });
    }
  }

  formSubmit() {
    this.tideSaved.emit({ ...this.tide, ...this.tideForm.value } as Tide);
    this.activeModal.close();
  }
}
