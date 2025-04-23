import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalcolaImportiComponent } from './calcola-importi.component';

describe('CalcolaImportiComponent', () => {
  let component: CalcolaImportiComponent;
  let fixture: ComponentFixture<CalcolaImportiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalcolaImportiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CalcolaImportiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
