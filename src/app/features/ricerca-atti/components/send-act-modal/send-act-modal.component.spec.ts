import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SendActModalComponent } from './send-act-modal.component';

describe('SendActModalComponent', () => {
  let component: SendActModalComponent;
  let fixture: ComponentFixture<SendActModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SendActModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SendActModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
