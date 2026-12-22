import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { License } from '../../interfaces/license-list-response';
import { LicenseService } from '../../services/license-service';
import { LicenseItemComponent } from '../../components/license-item-component/license-item-component';
import { LicenseModal } from '../../modals/license-modal/license-modal';
import { ConfirmDeleteModal } from '../../shared/confirm-delete-modal/confirm-delete-modal';

@Component({
  imports: [LicenseItemComponent],
  selector: 'app-license-page',
  styleUrl: './license-page.css',
  templateUrl: './license-page.html',
})
export class LicensePage implements OnInit {
  licenseService = inject(LicenseService);
  private modalService = inject(NgbModal);

  licenseList = signal<License[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadList();
  }

  loadList() {
    this.licenseService.getAll().subscribe({
      next: (response) => {
        this.licenseList.set(response.data);
        this.errorMessage.set('');
      },
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  openAddModal() {
    const modalRef = this.modalService.open(LicenseModal);
    modalRef.componentInstance.licenseSaved.subscribe((newLicense: License) => {
      this.licenseService.create(newLicense).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openEditModal(license: License) {
    const modalRef = this.modalService.open(LicenseModal);
    modalRef.componentInstance.license = license;
    modalRef.componentInstance.licenseSaved.subscribe((editedLicense: License) => {
      this.licenseService.update(editedLicense.id, editedLicense).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openDeleteModal(license: License) {
    const modalRef = this.modalService.open(ConfirmDeleteModal);
    modalRef.componentInstance.itemName = license.number;
    modalRef.componentInstance.confirmDelete.subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.licenseService.delete(license.id).subscribe({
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
