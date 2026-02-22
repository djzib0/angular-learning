import { Component, OnInit} from '@angular/core';
import { SurveyStore } from '../../store/survey.store';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterOutlet } from "../../../../../node_modules/@angular/router/types/_router_module-chunk";
import { RouterLinkWithHref } from "@angular/router";
import { UsersList } from '../users-list/users-list';

@Component({
  selector: 'app-surveys-list',
  imports: [CommonModule, DatePipe, RouterLinkWithHref, UsersList],
  templateUrl: './surveys-list.html',
  styleUrl: './surveys-list.css',
})
export class SurveysList {

  constructor (public store: SurveyStore) {};

  ngOnInit() {
    this.store.loadSurveys();
  }

}
