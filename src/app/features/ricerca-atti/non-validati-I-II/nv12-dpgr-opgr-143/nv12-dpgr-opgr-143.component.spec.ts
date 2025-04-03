import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nv12DpgrOpgr143Component } from './nv12-dpgr-opgr-143.component';

describe('Nv12DpgrOpgr143Component', () => {
  let component: Nv12DpgrOpgr143Component;
  let fixture: ComponentFixture<Nv12DpgrOpgr143Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nv12DpgrOpgr143Component],
    }).compileComponents();

    fixture = TestBed.createComponent(Nv12DpgrOpgr143Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
