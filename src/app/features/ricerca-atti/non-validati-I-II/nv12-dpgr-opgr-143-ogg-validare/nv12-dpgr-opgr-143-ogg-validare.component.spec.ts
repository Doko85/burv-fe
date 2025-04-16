import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nv12DpgrOpgr143OggValidareComponent } from './nv12-dpgr-opgr-143-ogg-validare.component';

describe('Nv12DpgrOpgr143OggValidareComponent', () => {
  let component: Nv12DpgrOpgr143OggValidareComponent;
  let fixture: ComponentFixture<Nv12DpgrOpgr143OggValidareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nv12DpgrOpgr143OggValidareComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Nv12DpgrOpgr143OggValidareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
