import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputNotes } from './input-notes';

describe('InputNotes', () => {
  let component: InputNotes;
  let fixture: ComponentFixture<InputNotes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputNotes],
    }).compileComponents();

    fixture = TestBed.createComponent(InputNotes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
