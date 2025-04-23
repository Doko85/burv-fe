import { ComponentFixture, TestBed } from '@angular/core/testing';

import { V12AssociatiComponent } from './v12-associati.component';

describe('V12AssociatiComponent', () => {
  let component: V12AssociatiComponent;
  let fixture: ComponentFixture<V12AssociatiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [V12AssociatiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(V12AssociatiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
