import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreazioneBollettinoComponent } from './creazione-bollettino.component';

describe('CreazioneBollettinoComponent', () => {
  let component: CreazioneBollettinoComponent;
  let fixture: ComponentFixture<CreazioneBollettinoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreazioneBollettinoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CreazioneBollettinoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
