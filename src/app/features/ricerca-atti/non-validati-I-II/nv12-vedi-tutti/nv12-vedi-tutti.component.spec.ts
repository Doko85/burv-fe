import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nv12VediTuttiComponent } from './nv12-vedi-tutti.component';

describe('Nv12VediTuttiComponent', () => {
  let component: Nv12VediTuttiComponent;
  let fixture: ComponentFixture<Nv12VediTuttiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nv12VediTuttiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Nv12VediTuttiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
