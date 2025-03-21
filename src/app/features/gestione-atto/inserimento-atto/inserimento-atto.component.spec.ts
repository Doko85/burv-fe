import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InserimentoAttoComponent } from './inserimento-atto.component';

describe('InserimentoAttoComponent', () => {
  let component: InserimentoAttoComponent;
  let fixture: ComponentFixture<InserimentoAttoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InserimentoAttoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InserimentoAttoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
