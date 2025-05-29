import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormAppaltiComponent } from './form-appalti.component';

describe('FormAppaltiComponent', () => {
  let component: FormAppaltiComponent;
  let fixture: ComponentFixture<FormAppaltiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormAppaltiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormAppaltiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
