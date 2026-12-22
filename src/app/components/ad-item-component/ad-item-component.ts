import { Component, input, output } from '@angular/core';
import { Ad, AdPhoto } from '../../interfaces/ad-list-response';

@Component({
  imports: [],
  selector: 'app-ad-item-component',
  styleUrl: './ad-item-component.css',
  templateUrl: './ad-item-component.html',
})
export class AdItemComponent {
  ad = input<Ad>();
  editClicked = output<Ad>();
  deleteClicked = output<Ad>();
  addPhotoClicked = output<Ad>();
  deletePhotoClicked = output<AdPhoto>();

  emitEditClicked() {
    this.editClicked.emit(this.ad()!);
  }

  emitDeleteClicked() {
    this.deleteClicked.emit(this.ad()!);
  }

  emitAddPhotoClicked() {
    this.addPhotoClicked.emit(this.ad()!);
  }

  emitDeletePhotoClicked(photo: AdPhoto) {
    this.deletePhotoClicked.emit(photo);
  }
}
