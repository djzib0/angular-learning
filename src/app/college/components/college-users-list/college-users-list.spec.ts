import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollegeUsersList } from './college-users-list';

describe('CollegeUsersList', () => {
  let component: CollegeUsersList;
  let fixture: ComponentFixture<CollegeUsersList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollegeUsersList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CollegeUsersList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
