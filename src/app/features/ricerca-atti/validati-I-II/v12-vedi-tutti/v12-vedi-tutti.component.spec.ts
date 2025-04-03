import { ComponentFixture, TestBed } from '@angular/core/testing';

import { V12VediTuttiComponent } from './v12-vedi-tutti.component';

describe('V12VediTuttiComponent', () => {
  let component: V12VediTuttiComponent;
  let fixture: ComponentFixture<V12VediTuttiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [V12VediTuttiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(V12VediTuttiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
