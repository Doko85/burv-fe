import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnteAutocompleteComponent } from './ente-autocomplete.component';

describe('EnteAutocompleteComponent', () => {
  let component: EnteAutocompleteComponent;
  let fixture: ComponentFixture<EnteAutocompleteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnteAutocompleteComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EnteAutocompleteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
