import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnteInserzionistaAutocompleteComponent } from './ente-inserzionista-autocomplete.component';

describe('EnteInserzionistaAutocompleteComponent', () => {
  let component: EnteInserzionistaAutocompleteComponent;
  let fixture: ComponentFixture<EnteInserzionistaAutocompleteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnteInserzionistaAutocompleteComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EnteInserzionistaAutocompleteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
