import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
  imports: [CommonModule]
})
export class ModalComponent {
  @Input() title!: string;
  @Input() isVisible!: boolean;
  @Input() size: 'sm' | 'md' | 'lg' | 'xl' = 'md' ;
  @Input() marginTop: boolean = true;
  @Input() confirmActionLabel: string = 'Salva';
  @Input() cancelActionLabel: string = 'Chiudi';
  @Input() showFooter: boolean = true;
  @Input() customModal: boolean = false;
  @Input() confirm?: (...args: any[]) => void;
  @Output() close: EventEmitter<void>= new EventEmitter();

  constructor () {}
     
  /**
   * Azione di cliusura e annullamento dell'azione della modale
   */
  closeModal() {
    this.close.emit();
  }
}
