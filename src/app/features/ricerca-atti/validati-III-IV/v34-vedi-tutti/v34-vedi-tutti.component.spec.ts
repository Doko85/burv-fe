import { ComponentFixture, TestBed } from '@angular/core/testing';

import { V34VediTuttiComponent } from './v34-vedi-tutti.component';

describe('V34VediTuttiComponent', () => {
  let component: V34VediTuttiComponent;
  let fixture: ComponentFixture<V34VediTuttiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [V34VediTuttiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(V34VediTuttiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
