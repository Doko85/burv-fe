import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ckeditor4WrapperComponent } from './ckeditor4-wrapper.component';

describe('Ckeditor4WrapperComponent', () => {
  let component: Ckeditor4WrapperComponent;
  let fixture: ComponentFixture<Ckeditor4WrapperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ckeditor4WrapperComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Ckeditor4WrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
