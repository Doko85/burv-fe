import { ComponentFixture, TestBed } from '@angular/core/testing';

import AttiNonValidati12Component from './atti-non-validati-12.component';

describe('AttiNonValidati12Component', () => {
  let component: AttiNonValidati12Component;
  let fixture: ComponentFixture<AttiNonValidati12Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttiNonValidati12Component],
    }).compileComponents();

    fixture = TestBed.createComponent(AttiNonValidati12Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
