import { Component, inject, Input, OnInit, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Forecast } from '../../interfaces/forecast-list-response';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-forecast-modal',
  styleUrl: './forecast-modal.css',
  templateUrl: './forecast-modal.html',
})
export class ForecastModal implements OnInit {
  activeModal = inject(NgbActiveModal);
  @Input() forecast: Forecast | undefined;
  forecastSaved = output<Forecast>();

  forecastForm = new FormGroup({
    zone_id: new FormControl(0),
    date: new FormControl(''),
    visibility: new FormControl(0),
    visibility_level: new FormControl('media'),
    water_temperature: new FormControl(0),
    air_temperature: new FormControl(0),
    wind_speed: new FormControl(0),
    wind_direction: new FormControl('N'),
    wave_height: new FormControl(0),
    suitable: new FormControl(false),
  });

  ngOnInit(): void {
    if (this.forecast) {
      this.forecastForm.patchValue(this.forecast);
      this.forecastForm.patchValue({ date: this.forecast.date.slice(0, 10) });
    }
  }

  formSubmit() {
    this.forecastSaved.emit({ ...this.forecast, ...this.forecastForm.value } as Forecast);
    this.activeModal.close();
  }
}
