import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nv12BozzaComponent } from './nv12-bozza.component';

describe('Nv12BozzaComponent', () => {
  let component: Nv12BozzaComponent;
  let fixture: ComponentFixture<Nv12BozzaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nv12BozzaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Nv12BozzaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
