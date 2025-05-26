import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDgrComponent } from './form-dgr.component';

describe('FormDgrComponent', () => {
  let component: FormDgrComponent;
  let fixture: ComponentFixture<FormDgrComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormDgrComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormDgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
