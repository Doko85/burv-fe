import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDcrComponent } from './form-dcr.component';

describe('FormDcrComponent', () => {
  let component: FormDcrComponent;
  let fixture: ComponentFixture<FormDcrComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormDcrComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormDcrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
