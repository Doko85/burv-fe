import { Component, Input } from '@angular/core';
import { DashboardData } from '@models/types/dashboard-data.type';
import { DashboardBollettiniComponent } from '../components/dashboard-bollettini/dashboard-bollettini.component';

@Component({
  selector: 'app-gestione-bollettini',
  imports: [DashboardBollettiniComponent],
  templateUrl: './gestione-bollettini.component.html',
  styleUrl: './gestione-bollettini.component.scss'
})
export default class GestioneBollettiniComponent {
  @Input() data!: DashboardData;
}
