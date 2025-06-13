import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nv12DdrOdrOggValidareComponent } from './nv12-ddr-odr-ogg-validare.component';

describe('Nv12DdrOdrOggValidareComponent', () => {
  let component: Nv12DdrOdrOggValidareComponent;
  let fixture: ComponentFixture<Nv12DdrOdrOggValidareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nv12DdrOdrOggValidareComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Nv12DdrOdrOggValidareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
