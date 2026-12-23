import { Component, inject, Input, OnInit, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { License } from '../../interfaces/license-list-response';
import { User } from '../../interfaces/user-list-response';
import { UserService } from '../../services/user-service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-license-modal',
  styleUrl: './license-modal.css',
  templateUrl: './license-modal.html',
})
export class LicenseModal implements OnInit {
  activeModal = inject(NgbActiveModal);
  private userService = inject(UserService);
  @Input() license: License | undefined;
  licenseSaved = output<License>();
  users = signal<User[]>([]);

  licenseForm = new FormGroup({
    user_id: new FormControl<number | null>(null, Validators.required),
    number: new FormControl(''),
    type: new FormControl(''),
    region: new FormControl(''),
    issue_date: new FormControl(''),
    expiration_date: new FormControl(''),
    valid: new FormControl(false),
  });

  ngOnInit(): void {
    this.userService.getAll().subscribe((response) => this.users.set(response.data));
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
