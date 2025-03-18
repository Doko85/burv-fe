import { Component, Input, OnInit } from '@angular/core';
import { DashboardData } from '@models/types/dashboard-data.type';

@Component({
  selector: 'app-gestione-bollettini',
  imports: [],
  templateUrl: './gestione-bollettini.component.html',
  styleUrl: './gestione-bollettini.component.scss'
})
export default class GestioneBollettiniComponent implements OnInit {
  @Input() data!: DashboardData;
  
  ngOnInit(): void {
    console.log(this.data);
  }

}
