import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormSorComponent } from './form-sor.component';

describe('FormSorComponent', () => {
  let component: FormSorComponent;
  let fixture: ComponentFixture<FormSorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormSorComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormSorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
