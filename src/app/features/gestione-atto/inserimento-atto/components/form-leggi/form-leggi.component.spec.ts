import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormLeggiComponent } from './form-leggi.component';

describe('FormLeggiComponent', () => {
  let component: FormLeggiComponent;
  let fixture: ComponentFixture<FormLeggiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormLeggiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormLeggiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
