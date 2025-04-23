import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidaAssociaComponent } from './valida-associa.component';

describe('ValidaAssociaComponent', () => {
  let component: ValidaAssociaComponent;
  let fixture: ComponentFixture<ValidaAssociaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidaAssociaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ValidaAssociaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
