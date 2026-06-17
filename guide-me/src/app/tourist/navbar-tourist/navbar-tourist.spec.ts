import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavbarTourist } from './navbar-tourist';

describe('NavbarTourist', () => {
  let component: NavbarTourist;
  let fixture: ComponentFixture<NavbarTourist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarTourist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavbarTourist);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
