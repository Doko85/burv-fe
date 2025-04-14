import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultaStoricoComponent } from './consulta-storico.component';

describe('ConsultaStoricoComponent', () => {
  let component: ConsultaStoricoComponent;
  let fixture: ComponentFixture<ConsultaStoricoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultaStoricoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ConsultaStoricoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
