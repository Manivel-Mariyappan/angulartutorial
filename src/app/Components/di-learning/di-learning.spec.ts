import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiLearning } from './di-learning';

describe('DiLearning', () => {
  let component: DiLearning;
  let fixture: ComponentFixture<DiLearning>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiLearning],
    }).compileComponents();

    fixture = TestBed.createComponent(DiLearning);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
