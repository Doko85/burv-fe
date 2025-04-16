import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nv34VediTuttiComponent } from './nv34-vedi-tutti.component';

describe('Nv34VediTuttiComponent', () => {
  let component: Nv34VediTuttiComponent;
  let fixture: ComponentFixture<Nv34VediTuttiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nv34VediTuttiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Nv34VediTuttiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
