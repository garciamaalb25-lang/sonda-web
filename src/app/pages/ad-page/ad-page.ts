import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Ad, AdPhoto } from '../../interfaces/ad-list-response';
import { AdService } from '../../services/ad-service';
import { AdPhotoService } from '../../services/ad-photo-service';
import { AdPhotoModal } from '../../modals/ad-photo-modal/ad-photo-modal';
import { AdItemComponent } from '../../components/ad-item-component/ad-item-component';
import { AdModal } from '../../modals/ad-modal/ad-modal';
import { ConfirmDeleteModal } from '../../shared/confirm-delete-modal/confirm-delete-modal';

@Component({
  imports: [AdItemComponent],
  selector: 'app-ad-page',
  styleUrl: './ad-page.css',
  templateUrl: './ad-page.html',
})
export class AdPage implements OnInit {
  adService = inject(AdService);
  private adPhotoService = inject(AdPhotoService);
  private modalService = inject(NgbModal);

  adList = signal<Ad[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadList();
  }

  loadList() {
    this.adService.getAll().subscribe({
      next: (response) => {
        this.adList.set(response.data);
        this.errorMessage.set('');
      },
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  openAddModal() {
    const modalRef = this.modalService.open(AdModal);
    modalRef.componentInstance.adSaved.subscribe((newAd: Ad) => {
      this.adService.create(newAd).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openEditModal(ad: Ad) {
    const modalRef = this.modalService.open(AdModal);
    modalRef.componentInstance.ad = ad;
    modalRef.componentInstance.adSaved.subscribe((editedAd: Ad) => {
      this.adService.update(editedAd.id, editedAd).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openDeleteModal(ad: Ad) {
    const modalRef = this.modalService.open(ConfirmDeleteModal);
    modalRef.componentInstance.itemName = ad.title;
    modalRef.componentInstance.confirmDelete.subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.adService.delete(ad.id).subscribe({
          next: () => this.loadList(),
          error: (error: HttpErrorResponse) => this.showError(error),
        });
      }
    });
  }

  openAddPhotoModal(ad: Ad) {
    const modalRef = this.modalService.open(AdPhotoModal);
    modalRef.componentInstance.photoSaved.subscribe((url: string) => {
      this.adPhotoService.create({ url, ad_id: ad.id }).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  deletePhoto(photo: AdPhoto) {
    this.adPhotoService.delete(photo.id).subscribe({
      next: () => this.loadList(),
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  private showError(error: HttpErrorResponse) {
    this.errorMessage.set(error.error?.message ?? 'No se pudo completar la operación.');
  }
}
