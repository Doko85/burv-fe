import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormLrLsRcrRgrComponent } from './form-lr-ls-rcr-rgr.component';

describe('FormLrLsRcrRgrComponent', () => {
  let component: FormLrLsRcrRgrComponent;
  let fixture: ComponentFixture<FormLrLsRcrRgrComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormLrLsRcrRgrComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormLrLsRcrRgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
