import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeSection } from './employee-section';

describe('EmployeeSection', () => {
  let component: EmployeeSection;
  let fixture: ComponentFixture<EmployeeSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
