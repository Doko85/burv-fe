import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormRegolamentiComponent } from './form-regolamenti.component';

describe('FormRegolamentiComponent', () => {
  let component: FormRegolamentiComponent;
  let fixture: ComponentFixture<FormRegolamentiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormRegolamentiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormRegolamentiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
