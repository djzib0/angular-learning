import { Component, OnInit } from '@angular/core';
import { EmployeeStore } from '../../store/employee.store';
import { RouterLink, RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-employee-list',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  
  constructor (public store: EmployeeStore) {};

  ngOnInit() {
    this.store.loadAllEmployees();
  }

}
