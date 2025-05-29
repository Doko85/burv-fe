import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDupcrComponent } from './form-dupcr.component';

describe('FormDupcrComponent', () => {
  let component: FormDupcrComponent;
  let fixture: ComponentFixture<FormDupcrComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormDupcrComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormDupcrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
