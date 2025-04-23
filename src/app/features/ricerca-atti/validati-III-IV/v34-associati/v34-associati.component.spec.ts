import { ComponentFixture, TestBed } from '@angular/core/testing';

import { V34AssociatiComponent } from './v34-associati.component';

describe('V34AssociatiComponent', () => {
  let component: V34AssociatiComponent;
  let fixture: ComponentFixture<V34AssociatiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [V34AssociatiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(V34AssociatiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
