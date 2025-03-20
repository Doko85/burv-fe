import { ComponentFixture, TestBed } from '@angular/core/testing';

import DashboardBurvComponent from './dashboard-burv.component';

describe('DashboardBurvComponent', () => {
  let component: DashboardBurvComponent;
  let fixture: ComponentFixture<DashboardBurvComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardBurvComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardBurvComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
