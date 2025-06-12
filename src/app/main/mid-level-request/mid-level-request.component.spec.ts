import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MidLevelRequestComponent } from './mid-level-request.component';

describe('MidLevelRequestComponent', () => {
  let component: MidLevelRequestComponent;
  let fixture: ComponentFixture<MidLevelRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MidLevelRequestComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MidLevelRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
