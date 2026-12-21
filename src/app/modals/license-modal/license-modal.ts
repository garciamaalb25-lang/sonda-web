import { Component, inject, Input, OnInit, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { License } from '../../interfaces/license-list-response';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-license-modal',
  styleUrl: './license-modal.css',
  templateUrl: './license-modal.html',
})
export class LicenseModal implements OnInit {
  activeModal = inject(NgbActiveModal);
  @Input() license: License | undefined;
  licenseSaved = output<License>();

  licenseForm = new FormGroup({
    user_id: new FormControl(0),
    number: new FormControl(''),
    type: new FormControl(''),
    region: new FormControl(''),
    issue_date: new FormControl(''),
    expiration_date: new FormControl(''),
    valid: new FormControl(false),
  });

  ngOnInit(): void {
    if (this.license) {
      this.licenseForm.patchValue(this.license);
      this.licenseForm.patchValue({ issue_date: this.license.issue_date.slice(0, 10) });
      this.licenseForm.patchValue({ expiration_date: this.license.expiration_date.slice(0, 10) });
    }
  }

  formSubmit() {
    this.licenseSaved.emit({ ...this.license, ...this.licenseForm.value } as License);
    this.activeModal.close();
  }
}
