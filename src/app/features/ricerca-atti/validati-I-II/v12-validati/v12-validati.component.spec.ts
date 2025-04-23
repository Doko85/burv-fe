import { ComponentFixture, TestBed } from '@angular/core/testing';

import { V12ValidatiComponent } from './v12-validati.component';

describe('V12ValidatiComponent', () => {
  let component: V12ValidatiComponent;
  let fixture: ComponentFixture<V12ValidatiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [V12ValidatiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(V12ValidatiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
