import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDpcrComponent } from './form-dpcr.component';

describe('FormDpcrComponent', () => {
  let component: FormDpcrComponent;
  let fixture: ComponentFixture<FormDpcrComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormDpcrComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormDpcrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
