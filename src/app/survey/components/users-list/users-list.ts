import { Component, OnInit } from '@angular/core';
import { SurveyStore } from '../../store/survey.store';

@Component({
  selector: 'app-users-list',
  imports: [],
  templateUrl: './users-list.html',
  styleUrl: './users-list.css',
})
export class UsersList {
  
  constructor(public store: SurveyStore) {};

  ngOnInit() {
    this.store.loadUsers();
  }

}

