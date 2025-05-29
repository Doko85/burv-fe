import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDdrOdrComponent } from './form-ddr-odr.component';

describe('FormDdrOdrComponent', () => {
  let component: FormDdrOdrComponent;
  let fixture: ComponentFixture<FormDdrOdrComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormDdrOdrComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormDdrOdrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
