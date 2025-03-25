import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiltriAttiComponent } from './filtri-atti.component';

describe('FiltriAttiComponent', () => {
  let component: FiltriAttiComponent;
  let fixture: ComponentFixture<FiltriAttiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltriAttiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiltriAttiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
