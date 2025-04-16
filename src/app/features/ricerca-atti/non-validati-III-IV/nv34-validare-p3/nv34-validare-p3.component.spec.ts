import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nv34ValidareP3Component } from './nv34-validare-p3.component';

describe('Nv34ValidareP3Component', () => {
  let component: Nv34ValidareP3Component;
  let fixture: ComponentFixture<Nv34ValidareP3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nv34ValidareP3Component],
    }).compileComponents();

    fixture = TestBed.createComponent(Nv34ValidareP3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
