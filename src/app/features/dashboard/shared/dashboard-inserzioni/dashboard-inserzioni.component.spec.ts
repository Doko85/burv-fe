import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardInsersioniComponent } from './dashboard-inserzioni.component';

describe('DashboardInsersioniComponent', () => {
  let component: DashboardInsersioniComponent;
  let fixture: ComponentFixture<DashboardInsersioniComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardInsersioniComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardInsersioniComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
