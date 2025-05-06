import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormAttiEntiVariComponent } from './form-atti-enti-vari.component';

describe('FormAttiEntiVariComponent', () => {
  let component: FormAttiEntiVariComponent;
  let fixture: ComponentFixture<FormAttiEntiVariComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormAttiEntiVariComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormAttiEntiVariComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
