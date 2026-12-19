import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RenderingLearning } from './rendering-learning';

describe('RenderingLearning', () => {
  let component: RenderingLearning;
  let fixture: ComponentFixture<RenderingLearning>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RenderingLearning],
    }).compileComponents();

    fixture = TestBed.createComponent(RenderingLearning);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
