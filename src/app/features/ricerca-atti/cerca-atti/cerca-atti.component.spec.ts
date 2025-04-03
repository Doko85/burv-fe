import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CercaAttiComponent } from './cerca-atti.component';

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
