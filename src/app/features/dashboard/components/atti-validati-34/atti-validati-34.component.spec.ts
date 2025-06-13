import { ComponentFixture, TestBed } from '@angular/core/testing';

import AttiValidati34Component from './atti-validati-34.component';

describe('AttiValidati34Component', () => {
  let component: AttiValidati34Component;
  let fixture: ComponentFixture<AttiValidati34Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttiValidati34Component],
    }).compileComponents();

    fixture = TestBed.createComponent(AttiValidati34Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
