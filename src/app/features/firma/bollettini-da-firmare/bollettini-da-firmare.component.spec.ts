import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BollettiniDaFirmareComponent } from './bollettini-da-firmare.component';

describe('BollettiniDaFirmareComponent', () => {
  let component: BollettiniDaFirmareComponent;
  let fixture: ComponentFixture<BollettiniDaFirmareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BollettiniDaFirmareComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BollettiniDaFirmareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
