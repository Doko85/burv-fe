import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BollettinoAttiTableComponent } from './bollettino-atti-table.component';

describe('BollettinoAttiTableComponent', () => {
  let component: BollettinoAttiTableComponent;
  let fixture: ComponentFixture<BollettinoAttiTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BollettinoAttiTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BollettinoAttiTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
