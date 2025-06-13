import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaseRicercaComponent } from './base-ricerca.component';

describe('BaseRicercaComponent', () => {
  let component: BaseRicercaComponent;
  let fixture: ComponentFixture<BaseRicercaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BaseRicercaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BaseRicercaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
