import { ComponentFixture, TestBed } from '@angular/core/testing';

import AttiNonValidati34Component from './atti-non-validati-34.component';

describe('AttiNonValidati34Component', () => {
  let component: AttiNonValidati34Component;
  let fixture: ComponentFixture<AttiNonValidati34Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttiNonValidati34Component],
    }).compileComponents();

    fixture = TestBed.createComponent(AttiNonValidati34Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
