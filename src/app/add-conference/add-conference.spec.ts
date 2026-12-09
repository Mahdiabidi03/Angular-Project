import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddConference } from './add-conference';

describe('AddConference', () => {
  let component: AddConference;
  let fixture: ComponentFixture<AddConference>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddConference],
    }).compileComponents();

    fixture = TestBed.createComponent(AddConference);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
