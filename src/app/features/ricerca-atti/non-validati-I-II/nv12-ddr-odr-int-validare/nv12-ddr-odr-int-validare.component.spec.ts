import { ComponentFixture, TestBed } from '@angular/core/testing';

import Nv12DdrOdrIntValidareComponent from './nv12-ddr-odr-int-validare.component';

describe('Nv12DdrOdrIntValidareComponent', () => {
  let component: Nv12DdrOdrIntValidareComponent;
  let fixture: ComponentFixture<Nv12DdrOdrIntValidareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nv12DdrOdrIntValidareComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Nv12DdrOdrIntValidareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
