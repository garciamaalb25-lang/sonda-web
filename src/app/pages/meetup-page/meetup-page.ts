import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Meetup } from '../../interfaces/meetup-list-response';
import { MeetupService } from '../../services/meetup-service';
import { MeetupItemComponent } from '../../components/meetup-item-component/meetup-item-component';
import { MeetupModal } from '../../modals/meetup-modal/meetup-modal';
import { ConfirmDeleteModal } from '../../shared/confirm-delete-modal/confirm-delete-modal';

@Component({
  imports: [MeetupItemComponent],
  selector: 'app-meetup-page',
  styleUrl: './meetup-page.css',
  templateUrl: './meetup-page.html',
})
export class MeetupPage implements OnInit {
  meetupService = inject(MeetupService);
  private modalService = inject(NgbModal);

  meetupList = signal<Meetup[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadList();
  }

  loadList() {
    this.meetupService.getAll().subscribe({
      next: (response) => {
        this.meetupList.set(response.data);
        this.errorMessage.set('');
      },
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  openAddModal() {
    const modalRef = this.modalService.open(MeetupModal);
    modalRef.componentInstance.meetupSaved.subscribe((newMeetup: Meetup) => {
      this.meetupService.create(newMeetup).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openEditModal(meetup: Meetup) {
    const modalRef = this.modalService.open(MeetupModal);
    modalRef.componentInstance.meetup = meetup;
    modalRef.componentInstance.meetupSaved.subscribe((editedMeetup: Meetup) => {
      this.meetupService.update(editedMeetup.id, editedMeetup).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openDeleteModal(meetup: Meetup) {
    const modalRef = this.modalService.open(ConfirmDeleteModal);
    modalRef.componentInstance.itemName = meetup.title;
    modalRef.componentInstance.confirmDelete.subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.meetupService.delete(meetup.id).subscribe({
          next: () => this.loadList(),
          error: (error: HttpErrorResponse) => this.showError(error),
        });
      }
    });
  }

  join(meetup: Meetup) {
    this.meetupService.join(meetup.id).subscribe({
      next: () => this.loadList(),
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  leave(meetup: Meetup) {
    this.meetupService.leave(meetup.id).subscribe({
      next: () => this.loadList(),
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  private showError(error: HttpErrorResponse) {
    this.errorMessage.set(error.error?.message ?? 'No se pudo completar la operación.');
  }
}
