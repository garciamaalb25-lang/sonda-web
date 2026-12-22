import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Tide } from '../../interfaces/tide-list-response';
import { TideService } from '../../services/tide-service';
import { TideItemComponent } from '../../components/tide-item-component/tide-item-component';
import { TideModal } from '../../modals/tide-modal/tide-modal';
import { ConfirmDeleteModal } from '../../shared/confirm-delete-modal/confirm-delete-modal';

@Component({
  imports: [TideItemComponent],
  selector: 'app-tide-page',
  styleUrl: './tide-page.css',
  templateUrl: './tide-page.html',
})
export class TidePage implements OnInit {
  tideService = inject(TideService);
  private modalService = inject(NgbModal);

  tideList = signal<Tide[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadList();
  }

  loadList() {
    this.tideService.getAll().subscribe({
      next: (response) => {
        this.tideList.set(response.data);
        this.errorMessage.set('');
      },
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  openAddModal() {
    const modalRef = this.modalService.open(TideModal);
    modalRef.componentInstance.tideSaved.subscribe((newTide: Tide) => {
      this.tideService.create(newTide).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openEditModal(tide: Tide) {
    const modalRef = this.modalService.open(TideModal);
    modalRef.componentInstance.tide = tide;
    modalRef.componentInstance.tideSaved.subscribe((editedTide: Tide) => {
      this.tideService.update(editedTide.id, editedTide).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openDeleteModal(tide: Tide) {
    const modalRef = this.modalService.open(ConfirmDeleteModal);
    modalRef.componentInstance.itemName = `${tide.type} ${tide.time.slice(0, 5)}`;
    modalRef.componentInstance.confirmDelete.subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.tideService.delete(tide.id).subscribe({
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
