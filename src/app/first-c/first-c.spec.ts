import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FirstC } from './first-c';

describe('FirstC', () => {
  let component: FirstC;
  let fixture: ComponentFixture<FirstC>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FirstC],
    }).compileComponents();

    fixture = TestBed.createComponent(FirstC);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
