import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuidesList } from './guides-list';

describe('GuidesList', () => {
  let component: GuidesList;
  let fixture: ComponentFixture<GuidesList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuidesList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GuidesList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
