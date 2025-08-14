import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SiteDashboard } from './site-dashboard';

describe('SiteDashboard', () => {
  let component: SiteDashboard;
  let fixture: ComponentFixture<SiteDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SiteDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
