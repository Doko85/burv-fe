import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardBollettinoComponent } from './dashboard-bollettini.component';

describe('DashboardBollettinoComponent', () => {
  let component: DashboardBollettinoComponent;
  let fixture: ComponentFixture<DashboardBollettinoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardBollettinoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardBollettinoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
