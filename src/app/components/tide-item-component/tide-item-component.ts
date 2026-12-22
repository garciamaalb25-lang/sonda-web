import { Component, input, output } from '@angular/core';
import { Tide } from '../../interfaces/tide-list-response';

@Component({
  imports: [],
  selector: 'app-tide-item-component',
  styleUrl: './tide-item-component.css',
  templateUrl: './tide-item-component.html',
})
export class TideItemComponent {
  tide = input<Tide>();
  editClicked = output<Tide>();
  deleteClicked = output<Tide>();

  emitEditClicked() {
    this.editClicked.emit(this.tide()!);
  }

  emitDeleteClicked() {
    this.deleteClicked.emit(this.tide()!);
  }
}
