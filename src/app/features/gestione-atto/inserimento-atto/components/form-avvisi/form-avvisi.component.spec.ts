import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormAvvisiComponent } from './form-avvisi.component';

describe('FormAvvisiComponent', () => {
  let component: FormAvvisiComponent;
  let fixture: ComponentFixture<FormAvvisiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormAvvisiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormAvvisiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
