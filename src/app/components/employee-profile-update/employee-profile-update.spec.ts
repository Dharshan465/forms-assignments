import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeProfileUpdate } from './employee-profile-update';

describe('EmployeeProfileUpdate', () => {
  let component: EmployeeProfileUpdate;
  let fixture: ComponentFixture<EmployeeProfileUpdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeProfileUpdate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeProfileUpdate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
