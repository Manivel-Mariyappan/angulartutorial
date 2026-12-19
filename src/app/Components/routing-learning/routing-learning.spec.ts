import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoutingLearning } from './routing-learning';

describe('RoutingLearning', () => {
  let component: RoutingLearning;
  let fixture: ComponentFixture<RoutingLearning>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoutingLearning],
    }).compileComponents();

    fixture = TestBed.createComponent(RoutingLearning);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
