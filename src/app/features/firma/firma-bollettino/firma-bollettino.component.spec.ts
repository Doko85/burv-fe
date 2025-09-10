import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FirmaBollettinoComponent } from './firma-bollettino.component';

describe('FirmaBollettinoComponent', () => {
  let component: FirmaBollettinoComponent;
  let fixture: ComponentFixture<FirmaBollettinoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FirmaBollettinoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FirmaBollettinoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
