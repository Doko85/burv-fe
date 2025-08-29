import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultaStoricoBollettinoModalComponent } from './consulta-storico-bollettino-modal.component';

describe('ConsultaStoricoBollettinoModalComponent', () => {
  let component: ConsultaStoricoBollettinoModalComponent;
  let fixture: ComponentFixture<ConsultaStoricoBollettinoModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultaStoricoBollettinoModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ConsultaStoricoBollettinoModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
