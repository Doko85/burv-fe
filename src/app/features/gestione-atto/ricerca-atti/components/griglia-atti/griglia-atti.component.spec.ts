import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrigliaAttiComponent } from './griglia-atti.component';

describe('GrigliaAttiComponent', () => {
  let component: GrigliaAttiComponent;
  let fixture: ComponentFixture<GrigliaAttiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GrigliaAttiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GrigliaAttiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
