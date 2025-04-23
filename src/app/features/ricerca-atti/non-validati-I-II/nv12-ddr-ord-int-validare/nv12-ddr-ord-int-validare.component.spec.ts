import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nv12DdrOrdIntValidareComponent } from './nv12-ddr-ord-int-validare.component';

describe('Nv12DdrOrdIntValidareComponent', () => {
  let component: Nv12DdrOrdIntValidareComponent;
  let fixture: ComponentFixture<Nv12DdrOrdIntValidareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nv12DdrOrdIntValidareComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Nv12DdrOrdIntValidareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
