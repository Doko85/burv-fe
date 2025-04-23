import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nv12DdrOrdInt143Component } from './nv12-ddr-ord-int-143.component';

describe('Nv12DdrOrdInt143Component', () => {
  let component: Nv12DdrOrdInt143Component;
  let fixture: ComponentFixture<Nv12DdrOrdInt143Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nv12DdrOrdInt143Component],
    }).compileComponents();

    fixture = TestBed.createComponent(Nv12DdrOrdInt143Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
