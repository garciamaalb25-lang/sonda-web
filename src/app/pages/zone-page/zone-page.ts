import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Zone } from '../../interfaces/zone-list-response';
import { ZoneService } from '../../services/zone-service';
import { ZoneItemComponent } from '../../components/zone-item-component/zone-item-component';
import { ZoneModal } from '../../modals/zone-modal/zone-modal';
import { ConfirmDeleteModal } from '../../shared/confirm-delete-modal/confirm-delete-modal';

@Component({
  imports: [ZoneItemComponent],
  selector: 'app-zone-page',
  styleUrl: './zone-page.css',
  templateUrl: './zone-page.html',
})
export class ZonePage implements OnInit {
  zoneService = inject(ZoneService);
  private modalService = inject(NgbModal);

  zoneList = signal<Zone[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadList();
  }

  loadList() {
    this.zoneService.getAll().subscribe({
      next: (response) => {
        this.zoneList.set(response.data);
        this.errorMessage.set('');
      },
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  openAddModal() {
    const modalRef = this.modalService.open(ZoneModal);
    modalRef.componentInstance.zoneSaved.subscribe((newZone: Zone) => {
      this.zoneService.create(newZone).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openEditModal(zone: Zone) {
    const modalRef = this.modalService.open(ZoneModal);
    modalRef.componentInstance.zone = zone;
    modalRef.componentInstance.zoneSaved.subscribe((editedZone: Zone) => {
      this.zoneService.update(editedZone.id, editedZone).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openDeleteModal(zone: Zone) {
    const modalRef = this.modalService.open(ConfirmDeleteModal);
    modalRef.componentInstance.itemName = zone.name;
    modalRef.componentInstance.confirmDelete.subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.zoneService.delete(zone.id).subscribe({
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
