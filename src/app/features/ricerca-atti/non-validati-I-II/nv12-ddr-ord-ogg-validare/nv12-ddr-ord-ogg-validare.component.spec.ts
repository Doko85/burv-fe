import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nv12DdrOrdOggValidareComponent } from './nv12-ddr-ord-ogg-validare.component';

describe('Nv12DdrOrdOggValidareComponent', () => {
  let component: Nv12DdrOrdOggValidareComponent;
  let fixture: ComponentFixture<Nv12DdrOrdOggValidareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nv12DdrOrdOggValidareComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Nv12DdrOrdOggValidareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
