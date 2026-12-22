import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Forecast } from '../../interfaces/forecast-list-response';
import { ForecastService } from '../../services/forecast-service';
import { ForecastItemComponent } from '../../components/forecast-item-component/forecast-item-component';
import { ForecastModal } from '../../modals/forecast-modal/forecast-modal';
import { ConfirmDeleteModal } from '../../shared/confirm-delete-modal/confirm-delete-modal';

@Component({
  imports: [ForecastItemComponent],
  selector: 'app-forecast-page',
  styleUrl: './forecast-page.css',
  templateUrl: './forecast-page.html',
})
export class ForecastPage implements OnInit {
  forecastService = inject(ForecastService);
  private modalService = inject(NgbModal);

  forecastList = signal<Forecast[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadList();
  }

  loadList() {
    this.forecastService.getAll().subscribe({
      next: (response) => {
        this.forecastList.set(response.data);
        this.errorMessage.set('');
      },
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  openAddModal() {
    const modalRef = this.modalService.open(ForecastModal);
    modalRef.componentInstance.forecastSaved.subscribe((newForecast: Forecast) => {
      this.forecastService.create(newForecast).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openEditModal(forecast: Forecast) {
    const modalRef = this.modalService.open(ForecastModal);
    modalRef.componentInstance.forecast = forecast;
    modalRef.componentInstance.forecastSaved.subscribe((editedForecast: Forecast) => {
      this.forecastService.update(editedForecast.id, editedForecast).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openDeleteModal(forecast: Forecast) {
    const modalRef = this.modalService.open(ConfirmDeleteModal);
    modalRef.componentInstance.itemName = `${forecast.zone?.name ?? 'Previsión'} ${forecast.date.slice(0, 10)}`;
    modalRef.componentInstance.confirmDelete.subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.forecastService.delete(forecast.id).subscribe({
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
