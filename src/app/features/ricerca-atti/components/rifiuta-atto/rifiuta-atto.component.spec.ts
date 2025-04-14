import { ComponentFixture, TestBed } from '@angular/core/testing';

import { rifiutaAttoComponent } from './rifiuta-atto.component';

describe('rifiutaAttoComponent', () => {
  let component: rifiutaAttoComponent;
  let fixture: ComponentFixture<rifiutaAttoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [rifiutaAttoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(rifiutaAttoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
