import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuideProfile } from './guide-profile';

describe('GuideProfile', () => {
  let component: GuideProfile;
  let fixture: ComponentFixture<GuideProfile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuideProfile]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GuideProfile);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
