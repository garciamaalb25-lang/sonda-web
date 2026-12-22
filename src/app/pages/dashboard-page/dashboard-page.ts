import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Forecast } from '../../interfaces/forecast-list-response';
import { License } from '../../interfaces/license-list-response';
import { User } from '../../interfaces/user-list-response';
import { Zone } from '../../interfaces/zone-list-response';
import { ForecastService } from '../../services/forecast-service';
import { LicenseService } from '../../services/license-service';
import { UserService } from '../../services/user-service';
import { ZoneService } from '../../services/zone-service';

@Component({
  imports: [RouterLink],
  selector: 'app-dashboard-page',
  styleUrl: './dashboard-page.css',
  templateUrl: './dashboard-page.html',
})
export class DashboardPage implements OnInit {
  private userService = inject(UserService);
  private licenseService = inject(LicenseService);
  private zoneService = inject(ZoneService);
  private forecastService = inject(ForecastService);

  users = signal<User[]>([]);
  licenses = signal<License[]>([]);
  zones = signal<Zone[]>([]);
  forecasts = signal<Forecast[]>([]);
  errorMessage = signal('');

  admins = computed(() => this.users().filter((user) => user.role === 'admin').length);
  validLicenses = computed(() => this.licenses().filter((license) => license.valid).length);
  suitableForecasts = computed(() => this.forecasts().filter((forecast) => forecast.suitable).length);
  suitablePercent = computed(() =>
    this.forecasts().length === 0
      ? 0
      : Math.round((this.suitableForecasts() / this.forecasts().length) * 100),
  );

  sections = [
    { path: '/users', label: 'Usuarios', icon: 'bi-people-fill', text: 'Cuentas y roles' },
    { path: '/licenses', label: 'Licencias', icon: 'bi-card-checklist', text: 'Licencias de pesca' },
    { path: '/zones', label: 'Zonas', icon: 'bi-geo-alt-fill', text: 'Zonas de pesca' },
    { path: '/forecasts', label: 'Previsiones', icon: 'bi-cloud-sun-fill', text: 'Mar y meteorología' },
    { path: '/tides', label: 'Mareas', icon: 'bi-tsunami', text: 'Pleamares y bajamares' },
    { path: '/sea-reports', label: 'Reportes', icon: 'bi-water', text: 'Estado del mar' },
    { path: '/spots', label: 'Spots', icon: 'bi-pin-map-fill', text: 'Puntos de pesca' },
    { path: '/meetups', label: 'Quedadas', icon: 'bi-calendar-event-fill', text: 'Salidas en grupo' },
    { path: '/ads', label: 'Anuncios', icon: 'bi-megaphone-fill', text: 'Compraventa' },
  ];

  ngOnInit(): void {
    forkJoin({
      users: this.userService.getAll(),
      licenses: this.licenseService.getAll(),
      zones: this.zoneService.getAll(),
      forecasts: this.forecastService.getAll(),
    }).subscribe({
      next: (response) => {
        this.users.set(response.users.data);
        this.licenses.set(response.licenses.data);
        this.zones.set(response.zones.data);
        this.forecasts.set(response.forecasts.data);
      },
      error: (error: HttpErrorResponse) =>
        this.errorMessage.set(error.error?.message ?? 'No se pudieron cargar las estadísticas.'),
    });
  }
}
