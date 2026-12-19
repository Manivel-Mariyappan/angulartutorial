import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DirectiveLearning } from './directive-learning';

describe('DirectiveLearning', () => {
  let component: DirectiveLearning;
  let fixture: ComponentFixture<DirectiveLearning>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DirectiveLearning],
    }).compileComponents();

    fixture = TestBed.createComponent(DirectiveLearning);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
