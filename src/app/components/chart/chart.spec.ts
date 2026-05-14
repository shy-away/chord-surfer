import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chart } from './chart';

describe('Chart', () => {
  let component: Chart;
  let fixture: ComponentFixture<Chart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chart],
    }).compileComponents();

    fixture = TestBed.createComponent(Chart);
    fixture.componentRef.setInput('notes', [[1, 1]]);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
