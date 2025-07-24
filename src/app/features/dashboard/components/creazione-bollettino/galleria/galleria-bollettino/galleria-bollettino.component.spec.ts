import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GalleriaBollettinoComponent } from './galleria-bollettino.component';

describe('GalleriaBollettinoComponent', () => {
  let component: GalleriaBollettinoComponent;
  let fixture: ComponentFixture<GalleriaBollettinoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GalleriaBollettinoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GalleriaBollettinoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
