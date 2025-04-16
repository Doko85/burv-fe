import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RifiutaAttoComponent } from './rifiuta-atto.component';

describe('RifiutaAttoComponent', () => {
  let component: RifiutaAttoComponent;
  let fixture: ComponentFixture<RifiutaAttoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RifiutaAttoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RifiutaAttoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
