import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nv34ValidareP4Component } from './nv34-validare-p4.component';

describe('Nv34ValidareP4Component', () => {
  let component: Nv34ValidareP4Component;
  let fixture: ComponentFixture<Nv34ValidareP4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nv34ValidareP4Component],
    }).compileComponents();

    fixture = TestBed.createComponent(Nv34ValidareP4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
