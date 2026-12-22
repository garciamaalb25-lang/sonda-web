import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Spot } from '../../interfaces/spot-list-response';
import { SpotService } from '../../services/spot-service';
import { SpotItemComponent } from '../../components/spot-item-component/spot-item-component';
import { SpotModal } from '../../modals/spot-modal/spot-modal';
import { ConfirmDeleteModal } from '../../shared/confirm-delete-modal/confirm-delete-modal';

@Component({
  imports: [SpotItemComponent],
  selector: 'app-spot-page',
  styleUrl: './spot-page.css',
  templateUrl: './spot-page.html',
})
export class SpotPage implements OnInit {
  spotService = inject(SpotService);
  private modalService = inject(NgbModal);

  spotList = signal<Spot[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadList();
  }

  loadList() {
    this.spotService.getAll().subscribe({
      next: (response) => {
        this.spotList.set(response.data);
        this.errorMessage.set('');
      },
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  openAddModal() {
    const modalRef = this.modalService.open(SpotModal);
    modalRef.componentInstance.spotSaved.subscribe((newSpot: Spot) => {
      this.spotService.create(newSpot).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openEditModal(spot: Spot) {
    const modalRef = this.modalService.open(SpotModal);
    modalRef.componentInstance.spot = spot;
    modalRef.componentInstance.spotSaved.subscribe((editedSpot: Spot) => {
      this.spotService.update(editedSpot.id, editedSpot).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openDeleteModal(spot: Spot) {
    const modalRef = this.modalService.open(ConfirmDeleteModal);
    modalRef.componentInstance.itemName = spot.name;
    modalRef.componentInstance.confirmDelete.subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.spotService.delete(spot.id).subscribe({
          next: () => this.loadList(),
          error: (error: HttpErrorResponse) => this.showError(error),
        });
      }
    });
  }

  private showError(error: HttpErrorResponse) {
    this.errorMessage.set(error.error?.message ?? 'No se pudo completar la operación.');
  }
}
