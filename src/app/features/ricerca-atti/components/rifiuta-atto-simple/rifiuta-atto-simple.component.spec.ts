import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RifiutaAttoSimpleComponent } from './rifiuta-atto-simple.component';

describe('RifiutaAttoSimpleComponent', () => {
  let component: RifiutaAttoSimpleComponent;
  let fixture: ComponentFixture<RifiutaAttoSimpleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RifiutaAttoSimpleComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RifiutaAttoSimpleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
