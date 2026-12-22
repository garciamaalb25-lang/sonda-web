import { Component, inject, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-ad-photo-modal',
  styleUrl: './ad-photo-modal.css',
  templateUrl: './ad-photo-modal.html',
})
export class AdPhotoModal {
  activeModal = inject(NgbActiveModal);
  photoSaved = output<string>();

  photoForm = new FormGroup({
    url: new FormControl(''),
  });

  formSubmit() {
    this.photoSaved.emit(this.photoForm.value.url ?? '');
    this.activeModal.close();
  }
}
