import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormEcarComponent } from './form-ecar.component';

describe('FormEcarComponent', () => {
  let component: FormEcarComponent;
  let fixture: ComponentFixture<FormEcarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormEcarComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormEcarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
