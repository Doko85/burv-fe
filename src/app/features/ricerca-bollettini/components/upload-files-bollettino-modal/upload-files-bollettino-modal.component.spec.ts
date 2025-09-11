import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadFilesBollettinoModalComponent } from './upload-files-bollettino-modal.component';

describe('UploadFilesBollettinoModalComponent', () => {
  let component: UploadFilesBollettinoModalComponent;
  let fixture: ComponentFixture<UploadFilesBollettinoModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UploadFilesBollettinoModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UploadFilesBollettinoModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
