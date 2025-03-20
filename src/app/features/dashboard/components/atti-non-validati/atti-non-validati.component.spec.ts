import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttiNonValidatiComponent } from './atti-non-validati.component';

describe('AttiNonValidatiComponent', () => {
  let component: AttiNonValidatiComponent;
  let fixture: ComponentFixture<AttiNonValidatiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttiNonValidatiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AttiNonValidatiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
