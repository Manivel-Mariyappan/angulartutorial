import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompLearning } from './comp-learning';

describe('CompLearning', () => {
  let component: CompLearning;
  let fixture: ComponentFixture<CompLearning>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompLearning],
    }).compileComponents();

    fixture = TestBed.createComponent(CompLearning);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
