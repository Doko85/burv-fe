import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttiValidatiComponent } from './atti-validati.component';

describe('AttiValidatiComponent', () => {
  let component: AttiValidatiComponent;
  let fixture: ComponentFixture<AttiValidatiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttiValidatiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AttiValidatiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
