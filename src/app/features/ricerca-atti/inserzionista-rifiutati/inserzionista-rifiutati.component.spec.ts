import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InserzionistaRifiutatiComponent } from './inserzionista-rifiutati.component';

describe('InserzionistaRifiutatiComponent', () => {
  let component: InserzionistaRifiutatiComponent;
  let fixture: ComponentFixture<InserzionistaRifiutatiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InserzionistaRifiutatiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InserzionistaRifiutatiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
