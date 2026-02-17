import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-employees-details',
  imports: [DatePipe, CurrencyPipe],
  templateUrl: './employees-details.html',
  styleUrl: './employees-details.css',
})
export class EmployeesDetails {

  http = inject(HttpClient);
  employee = signal<Employee>(initialEmployee)

  ngOnInit(): void {
    this.getEmployee();
  }

  getEmployee() {
    this.http.get("").subscribe({
      next: (res: any) => {
        console.log('employee', res)
        this.employee.set(res)
      },
      error: (error: any) => {
        console.log(error)
      }
    })
  } 
}

export type Employee = {
  employeeId: number,
  fullName: string,
  email: string,
  phone: string,
  gender: string,
  dateOfJoining: Date,
  employeeType: string,
  salary: number,
  departmentName: string,
  designationName: string,
}

const initialEmployee = {
  employeeId: 0,
  fullName: "",
  email: "",
  phone: "",
  gender: "",
  dateOfJoining: new Date(),
  employeeType: "",
  salary: 0,
  departmentName: "",
  designationName: "",
}
