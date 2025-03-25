import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RicercaAttiComponent } from './ricerca-atti.component';

describe('RicercaAttiComponent', () => {
  let component: RicercaAttiComponent;
  let fixture: ComponentFixture<RicercaAttiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RicercaAttiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RicercaAttiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
