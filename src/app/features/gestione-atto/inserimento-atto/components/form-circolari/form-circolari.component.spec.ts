import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormCircolariComponent } from './form-circolari.component';

describe('FormCircolariComponent', () => {
  let component: FormCircolariComponent;
  let fixture: ComponentFixture<FormCircolariComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormCircolariComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormCircolariComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
