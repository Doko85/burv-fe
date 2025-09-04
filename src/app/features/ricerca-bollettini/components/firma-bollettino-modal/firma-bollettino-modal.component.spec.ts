import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FirmaBollettinoModalComponent } from './firma-bollettino-modal.component';

describe('FirmaBollettinoModalComponent', () => {
  let component: FirmaBollettinoModalComponent;
  let fixture: ComponentFixture<FirmaBollettinoModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FirmaBollettinoModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FirmaBollettinoModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
