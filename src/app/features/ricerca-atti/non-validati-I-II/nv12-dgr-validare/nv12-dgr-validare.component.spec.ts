import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nv12DgrValidareComponent } from './nv12-dgr-validare.component';

describe('Nv12DgrValidareComponent', () => {
  let component: Nv12DgrValidareComponent;
  let fixture: ComponentFixture<Nv12DgrValidareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nv12DgrValidareComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Nv12DgrValidareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
