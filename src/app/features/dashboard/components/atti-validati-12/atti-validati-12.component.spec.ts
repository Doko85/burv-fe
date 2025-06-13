import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttiValidati12Component } from './atti-validati-12.component';

describe('AttiValidati12Component', () => {
  let component: AttiValidati12Component;
  let fixture: ComponentFixture<AttiValidati12Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttiValidati12Component],
    }).compileComponents();

    fixture = TestBed.createComponent(AttiValidati12Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
