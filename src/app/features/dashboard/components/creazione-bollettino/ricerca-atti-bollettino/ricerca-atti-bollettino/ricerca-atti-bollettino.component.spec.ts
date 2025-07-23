import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RicercaAttiBollettinoComponent } from './ricerca-atti-bollettino.component';

describe('RicercaAttiBollettinoComponent', () => {
  let component: RicercaAttiBollettinoComponent;
  let fixture: ComponentFixture<RicercaAttiBollettinoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RicercaAttiBollettinoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RicercaAttiBollettinoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
