import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormConcorsiComponent } from './form-concorsi.component';

describe('FormConcorsiComponent', () => {
  let component: FormConcorsiComponent;
  let fixture: ComponentFixture<FormConcorsiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormConcorsiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormConcorsiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
