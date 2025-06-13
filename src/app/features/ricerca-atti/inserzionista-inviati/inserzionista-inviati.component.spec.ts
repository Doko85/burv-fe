import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InserzionistaInviatiComponent } from './inserzionista-inviati.component';

describe('InserzionistaInviatiComponent', () => {
  let component: InserzionistaInviatiComponent;
  let fixture: ComponentFixture<InserzionistaInviatiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InserzionistaInviatiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InserzionistaInviatiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
