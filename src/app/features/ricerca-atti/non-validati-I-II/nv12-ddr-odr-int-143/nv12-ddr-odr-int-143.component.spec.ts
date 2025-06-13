import { ComponentFixture, TestBed } from '@angular/core/testing';

import Nv12DdrOdrInt143Component from './nv12-ddr-odr-int-143.component';

describe('Nv12DdrOdrInt143Component', () => {
  let component: Nv12DdrOdrInt143Component;
  let fixture: ComponentFixture<Nv12DdrOdrInt143Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nv12DdrOdrInt143Component],
    }).compileComponents();

    fixture = TestBed.createComponent(Nv12DdrOdrInt143Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
