import CercaAttiComponent from '@features/ricerca-atti/cerca-atti/cerca-atti.component';

import { ComponentFixture, TestBed } from '@angular/core/testing';

describe('CercaAttiComponent', () => {
  let component: CercaAttiComponent;
  let fixture: ComponentFixture<CercaAttiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CercaAttiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CercaAttiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
