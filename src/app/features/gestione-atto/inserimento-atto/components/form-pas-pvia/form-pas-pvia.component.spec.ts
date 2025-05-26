import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormPasPviaComponent } from './form-pas-pvia.component';

describe('FormPasPviaComponent', () => {
  let component: FormPasPviaComponent;
  let fixture: ComponentFixture<FormPasPviaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormPasPviaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormPasPviaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
