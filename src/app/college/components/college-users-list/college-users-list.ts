import { Component, OnInit } from '@angular/core';
import { CollegeStore } from '../../store/college.store';
import { DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-college-users-list',
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './college-users-list.html',
  styleUrl: './college-users-list.css',
})
export class CollegeUsersList {

  constructor(public store: CollegeStore) {};

  userForm: FormGroup = new FormGroup({
    userName: new FormControl(""),
  })

  ngOnInit() {
    this.store.loadUsers();
    this.store.setSelectedUser(null);
  }

  selectUser(selectedName: string): void {
    this.userForm.patchValue({userName: selectedName} )
  }

}
