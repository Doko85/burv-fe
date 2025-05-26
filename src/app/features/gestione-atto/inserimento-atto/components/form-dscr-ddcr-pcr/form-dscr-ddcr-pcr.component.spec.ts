import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDscrDdcrPcrComponent } from './form-dscr-ddcr-pcr.component';

describe('FormDscrDdcrPcrComponent', () => {
  let component: FormDscrDdcrPcrComponent;
  let fixture: ComponentFixture<FormDscrDdcrPcrComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormDscrDdcrPcrComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormDscrDdcrPcrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
