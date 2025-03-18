import { Component, Input, OnInit } from '@angular/core';
import { DashboardData } from '@models/types/dashboard-data.type';
import { DashboardInserzioniComponent } from '../components/dashboard-inserzioni/dashboard-inserzioni.component';
import { DashboardBollettiniComponent } from '../components/dashboard-bollettini/dashboard-bollettini.component';

@Component({
  selector: 'app-dashboard',
  imports: [DashboardInserzioniComponent, DashboardBollettiniComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export default class DashboardComponent {
  @Input() data!: DashboardData;
}
