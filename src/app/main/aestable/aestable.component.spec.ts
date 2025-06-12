import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AestableComponent } from './aestable.component';

describe('AestableComponent', () => {
  let component: AestableComponent;
  let fixture: ComponentFixture<AestableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AestableComponent]
    });
    fixture = TestBed.createComponent(AestableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
