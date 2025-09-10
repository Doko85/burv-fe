import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreviewBollettinoModalComponent } from './preview-bollettino-modal.component';

describe('PreviewBollettinoModalComponent', () => {
  let component: PreviewBollettinoModalComponent;
  let fixture: ComponentFixture<PreviewBollettinoModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreviewBollettinoModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PreviewBollettinoModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
