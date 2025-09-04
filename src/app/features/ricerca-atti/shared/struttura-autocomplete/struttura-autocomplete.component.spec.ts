import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StrutturaAutocompleteComponent } from './struttura-autocomplete.component';

describe('StrutturaAutocompleteComponent', () => {
  let component: StrutturaAutocompleteComponent;
  let fixture: ComponentFixture<StrutturaAutocompleteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StrutturaAutocompleteComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StrutturaAutocompleteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
