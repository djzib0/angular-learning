import { Component, OnInit, signal } from '@angular/core';
import { EmployeeStore } from '../../store/employee.store';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-employee-details',
  imports: [],
  templateUrl: './employee-details.html',
  styleUrl: './employee-details.css',
})
export class EmployeeDetails {

  
  constructor (public store: EmployeeStore, private route: ActivatedRoute) {};

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'))
    this.store.loadEmployeeById(id);
  }


}
