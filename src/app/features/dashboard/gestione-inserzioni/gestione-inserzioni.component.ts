import { Component, Input } from '@angular/core';
import { DashboardData } from '@models/types/dashboard-data.type';
import { DashboardInserzioniComponent } from '../components/dashboard-inserzioni/dashboard-inserzioni.component';

@Component({
  selector: 'app-gestione-inserzioni',
  imports: [DashboardInserzioniComponent],
  templateUrl: './gestione-inserzioni.component.html',
  styleUrl: './gestione-inserzioni.component.scss'
})
export default class GestioneInserzioniComponent {
  @Input() data!: DashboardData;
}
