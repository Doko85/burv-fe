import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestioneBollettiniComponent } from './gestione-bollettini.component';

describe('GestioneBollettiniComponent', () => {
  let component: GestioneBollettiniComponent;
  let fixture: ComponentFixture<GestioneBollettiniComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestioneBollettiniComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestioneBollettiniComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
