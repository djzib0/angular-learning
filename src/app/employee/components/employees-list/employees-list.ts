import { Component, OnInit } from '@angular/core';
import { EmployeeStore } from '../../store/employee.store';
import { RouterLink } from "@angular/router";
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-employees-list',
  imports: [RouterLink, DatePipe],
  templateUrl: './employees-list.html',
  styleUrl: './employees-list.css',
})
export class EmployeesList {

  constructor(public store: EmployeeStore) {};

  ngOnInit() {
    this.store.loadEmployees();
  }

}
