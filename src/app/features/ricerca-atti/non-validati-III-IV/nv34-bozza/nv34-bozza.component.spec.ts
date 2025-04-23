import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nv34BozzaComponent } from './nv34-bozza.component';

describe('Nv34BozzaComponent', () => {
  let component: Nv34BozzaComponent;
  let fixture: ComponentFixture<Nv34BozzaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nv34BozzaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Nv34BozzaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
