import { Component, OnInit } from '@angular/core';
import { EmployeeStore } from '../../store/employee.store';

@Component({
  selector: 'app-employee-list',
  imports: [],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  
  constructor (public store: EmployeeStore) {};

  ngOnInit() {
    this.store.loadAllEmployees();
  }

}
