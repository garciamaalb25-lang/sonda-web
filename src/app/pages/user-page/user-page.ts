import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { User } from '../../interfaces/user-list-response';
import { UserService } from '../../services/user-service';
import { UserItemComponent } from '../../components/user-item-component/user-item-component';
import { UserModal } from '../../modals/user-modal/user-modal';
import { ConfirmDeleteModal } from '../../shared/confirm-delete-modal/confirm-delete-modal';

@Component({
  imports: [UserItemComponent],
  selector: 'app-user-page',
  styleUrl: './user-page.css',
  templateUrl: './user-page.html',
})
export class UserPage implements OnInit {
  userService = inject(UserService);
  private modalService = inject(NgbModal);

  userList = signal<User[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadList();
  }

  loadList() {
    this.userService.getAll().subscribe({
      next: (response) => {
        this.userList.set(response.data);
        this.errorMessage.set('');
      },
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  openAddModal() {
    const modalRef = this.modalService.open(UserModal);
    modalRef.componentInstance.userSaved.subscribe((newUser: User) => {
      this.userService.create(newUser).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openEditModal(user: User) {
    const modalRef = this.modalService.open(UserModal);
    modalRef.componentInstance.user = user;
    modalRef.componentInstance.userSaved.subscribe((editedUser: User) => {
      this.userService.update(editedUser.id, editedUser).subscribe({
        next: () => this.loadList(),
        error: (error: HttpErrorResponse) => this.showError(error),
      });
    });
  }

  openDeleteModal(user: User) {
    const modalRef = this.modalService.open(ConfirmDeleteModal);
    modalRef.componentInstance.itemName = user.name;
    modalRef.componentInstance.confirmDelete.subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.userService.delete(user.id).subscribe({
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
