import { ComponentFixture, TestBed } from '@angular/core/testing';

import { V34ValidatiComponent } from './v34-validati.component';

describe('V34ValidatiComponent', () => {
  let component: V34ValidatiComponent;
  let fixture: ComponentFixture<V34ValidatiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [V34ValidatiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(V34ValidatiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
