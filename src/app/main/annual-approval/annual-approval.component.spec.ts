import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnnualApprovalComponent } from './annual-approval.component';

describe('AnnualApprovalComponent', () => {
  let component: AnnualApprovalComponent;
  let fixture: ComponentFixture<AnnualApprovalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AnnualApprovalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AnnualApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
