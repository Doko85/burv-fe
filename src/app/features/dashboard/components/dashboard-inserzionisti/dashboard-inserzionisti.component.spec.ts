import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardInserzionistiComponent } from './dashboard-inserzionisti.component';

describe('DashboardInserzionistiComponent', () => {
  let component: DashboardInserzionistiComponent;
  let fixture: ComponentFixture<DashboardInserzionistiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardInserzionistiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardInserzionistiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
