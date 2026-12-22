import { Component, inject, Input, OnInit, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Tide } from '../../interfaces/tide-list-response';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-tide-modal',
  styleUrl: './tide-modal.css',
  templateUrl: './tide-modal.html',
})
export class TideModal implements OnInit {
  activeModal = inject(NgbActiveModal);
  @Input() tide: Tide | undefined;
  tideSaved = output<Tide>();

  tideForm = new FormGroup({
    forecast_id: new FormControl(0),
    type: new FormControl('pleamar'),
    time: new FormControl(''),
    height: new FormControl(0),
  });

  ngOnInit(): void {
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
