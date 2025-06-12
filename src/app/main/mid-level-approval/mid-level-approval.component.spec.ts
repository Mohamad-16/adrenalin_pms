import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MidLevelApprovalComponent } from './mid-level-approval.component';

describe('MidLevelApprovalComponent', () => {
  let component: MidLevelApprovalComponent;
  let fixture: ComponentFixture<MidLevelApprovalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MidLevelApprovalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MidLevelApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
