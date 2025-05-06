import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDpgrOpgrComponent } from './form-dpgr-opgr.component';

describe('FormDpgrOpgrComponent', () => {
  let component: FormDpgrOpgrComponent;
  let fixture: ComponentFixture<FormDpgrOpgrComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormDpgrOpgrComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormDpgrOpgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
