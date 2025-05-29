import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormEsitiGaraComponent } from './form-esiti-gara.component';

describe('FormEsitiGaraComponent', () => {
  let component: FormEsitiGaraComponent;
  let fixture: ComponentFixture<FormEsitiGaraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormEsitiGaraComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormEsitiGaraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
