import { Component, Input } from '@angular/core';
import { DashboardInserzioniComponent } from '@features/dashboard/shared/dashboard-inserzioni/dashboard-inserzioni.component';
import { DashboardData } from '@models/types/dashboard-data.type';

@Component({
  selector: 'app-gestione-inserzioni',
  imports: [DashboardInserzioniComponent],
  templateUrl: './gestione-inserzioni.component.html',
  styleUrl: './gestione-inserzioni.component.scss'
})
export default class GestioneInserzioniComponent {
  @Input() data!: DashboardData;
}
