import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RicercaBollettiniComponent } from './ricerca-bollettini.component';

describe('RicercaBollettiniComponent', () => {
  let component: RicercaBollettiniComponent;
  let fixture: ComponentFixture<RicercaBollettiniComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RicercaBollettiniComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RicercaBollettiniComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
