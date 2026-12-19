import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemplateLearning } from './template-learning';

describe('TemplateLearning', () => {
  let component: TemplateLearning;
  let fixture: ComponentFixture<TemplateLearning>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateLearning],
    }).compileComponents();

    fixture = TestBed.createComponent(TemplateLearning);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
