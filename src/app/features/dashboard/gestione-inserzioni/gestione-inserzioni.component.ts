import { Component, Input, OnInit } from '@angular/core';
import { DashboardData } from '@models/types/dashboard-data.type';

@Component({
  selector: 'app-gestione-inserzioni',
  imports: [],
  templateUrl: './gestione-inserzioni.component.html',
  styleUrl: './gestione-inserzioni.component.scss'
})
export default class GestioneInserzioniComponent implements OnInit {
  @Input() data!: DashboardData;
  
  ngOnInit(): void {
    console.log(this.data);
  }

}
