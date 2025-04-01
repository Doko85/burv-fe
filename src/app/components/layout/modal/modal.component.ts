import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
  imports: [CommonModule],
})
export class ModalComponent {
  @Input() title!: string;
  @Input() isVisible!: boolean;
  @Input() size: 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() marginTop = true;
  @Input() confirmActionLabel = 'Salva';
  @Input() cancelActionLabel = 'Chiudi';
  @Input() showFooter = true;
  @Input() customModal = false;
  @Input() confirm?: (...args: unknown[]) => void;
  @Output() closed: EventEmitter<void> = new EventEmitter<void>();

  /**
   * Azione di chiusura e annullamento dell'azione della modale
   */
  closeModal() {
    this.closed.emit();
  }
}
