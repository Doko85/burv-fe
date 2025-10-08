import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDscrDdcrComponent } from './form-dscr-ddcr.component';

describe('FormDscrDdcrComponent', () => {
  let component: FormDscrDdcrComponent;
  let fixture: ComponentFixture<FormDscrDdcrComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormDscrDdcrComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormDscrDdcrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
