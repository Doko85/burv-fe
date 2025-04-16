import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nv34AvvPresValidareComponent } from './nv34-avv-pres-validare.component';

describe('Nv34AvvPresValidareComponent', () => {
  let component: Nv34AvvPresValidareComponent;
  let fixture: ComponentFixture<Nv34AvvPresValidareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nv34AvvPresValidareComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Nv34AvvPresValidareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
