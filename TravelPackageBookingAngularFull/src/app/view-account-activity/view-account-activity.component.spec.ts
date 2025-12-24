import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewAccountActivityComponent } from './view-account-activity.component';

describe('ViewAccountActivityComponent', () => {
  let component: ViewAccountActivityComponent;
  let fixture: ComponentFixture<ViewAccountActivityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewAccountActivityComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewAccountActivityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
