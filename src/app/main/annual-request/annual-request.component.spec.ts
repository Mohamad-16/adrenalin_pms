import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnnualRequestComponent } from './annual-request.component';

describe('AnnualRequestComponent', () => {
  let component: AnnualRequestComponent;
  let fixture: ComponentFixture<AnnualRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AnnualRequestComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AnnualRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
