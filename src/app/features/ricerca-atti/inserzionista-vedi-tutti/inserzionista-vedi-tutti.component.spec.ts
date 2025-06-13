import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InserzionistaVediTuttiComponent } from './inserzionista-vedi-tutti.component';

describe('InserzionistaVediTuttiComponent', () => {
  let component: InserzionistaVediTuttiComponent;
  let fixture: ComponentFixture<InserzionistaVediTuttiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InserzionistaVediTuttiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InserzionistaVediTuttiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
