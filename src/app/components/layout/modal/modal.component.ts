import { CommonModule } from '@angular/common';
import { Component, input, OnDestroy, output, TemplateRef } from '@angular/core';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
  imports: [CommonModule],
})
export class ModalComponent implements OnDestroy {
  title = input.required<string>();
  isVisible = input.required<boolean>();
  size = input<'sm' | 'md' | 'lg' | 'xl'>('md');
  marginTop = input<boolean>(true);
  confirmActionLabel = input<string>('Salva');
  cancelActionLabel = input<string>('Chiudi');
  showFooter = input<boolean>(true);
  customModal = input<boolean>(false);
  needConfirm = input<boolean>(true);
  inputTemplate = input<TemplateRef<unknown> | null>(null);

  confirm = output<void>();
  closed = output<void>();

  constructor() {
    document.body.classList.toggle('lock-scroll', true);
  }
  ngOnDestroy(): void {
    document.body.classList.toggle('lock-scroll', false);
  }

  /**
   * Azione di chiusura e annullamento dell'azione della modale
   */
  closeModal() {
    this.closed.emit();
  }
}
