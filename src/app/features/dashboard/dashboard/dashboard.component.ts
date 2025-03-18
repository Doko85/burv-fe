import { Component, Input, OnInit } from '@angular/core';
import { DashboardData } from '@models/types/dashboard-data.type';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export default class DashboardComponent implements OnInit {
  @Input() data!: DashboardData;
  
  ngOnInit(): void {
    console.log(this.data);
  }
}
