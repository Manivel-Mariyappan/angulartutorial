import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HttpLearning } from './http-learning';

describe('HttpLearning', () => {
  let component: HttpLearning;
  let fixture: ComponentFixture<HttpLearning>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpLearning],
    }).compileComponents();

    fixture = TestBed.createComponent(HttpLearning);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
