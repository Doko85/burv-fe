import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModificaAttoComponent } from './modifica-atto.component';

describe('ModificaAttoComponent', () => {
  let component: ModificaAttoComponent;
  let fixture: ComponentFixture<ModificaAttoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModificaAttoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModificaAttoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
