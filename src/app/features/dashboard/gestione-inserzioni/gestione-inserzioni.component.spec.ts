import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestioneInserzioniComponent } from './gestione-inserzioni.component';

describe('GestioneInserzioniComponent', () => {
  let component: GestioneInserzioniComponent;
  let fixture: ComponentFixture<GestioneInserzioniComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestioneInserzioniComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestioneInserzioniComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
