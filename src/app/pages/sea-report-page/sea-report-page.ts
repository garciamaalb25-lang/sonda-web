import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SeaReport } from '../../interfaces/sea-report-list-response';
import { SeaReportService } from '../../services/sea-report-service';
import { SeaReportItemComponent } from '../../components/sea-report-item-component/sea-report-item-component';
import { SeaReportModal } from '../../modals/sea-report-modal/sea-report-modal';
import { ConfirmDeleteModal } from '../../shared/confirm-delete-modal/confirm-delete-modal';

@Component({
  imports: [SeaReportItemComponent],
  selector: 'app-sea-report-page',
  styleUrl: './sea-report-page.css',
  templateUrl: './sea-report-page.html',
})
export class SeaReportPage implements OnInit {
  seaReportService = inject(SeaReportService);
  private modalService = inject(NgbModal);

  seaReportList = signal<SeaReport[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadList();
  }

  loadList() {
    this.seaReportService.getAll().subscribe({
      next: (response) => {
        this.seaReportList.set(response.data);
        this.errorMessage.set('');
      },
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  openAddModal() {
    const modalRef = this.modalService.open(SeaReportModal);
    modalRef.componentInstance.seaReportSaved.subscribe((newSeaReport: SeaReport) => {
      this.seaReportService.create(newSeaReport).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openEditModal(seaReport: SeaReport) {
    const modalRef = this.modalService.open(SeaReportModal);
    modalRef.componentInstance.seaReport = seaReport;
    modalRef.componentInstance.seaReportSaved.subscribe((editedSeaReport: SeaReport) => {
      this.seaReportService.update(editedSeaReport.id, editedSeaReport).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openDeleteModal(seaReport: SeaReport) {
    const modalRef = this.modalService.open(ConfirmDeleteModal);
    modalRef.componentInstance.itemName = `Reporte ${seaReport.date.slice(0, 10)}`;
    modalRef.componentInstance.confirmDelete.subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.seaReportService.delete(seaReport.id).subscribe({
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
