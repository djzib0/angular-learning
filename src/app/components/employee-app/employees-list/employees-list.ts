import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-employees-list',
  imports: [DatePipe, RouterLink],
  templateUrl: './employees-list.html',
  styleUrl: './employees-list.css',
})
export class EmployeesList {

  http = inject(HttpClient);

  allEmployees = signal<Employee[]>([])

  ngOnInit() {
    this.getAllEmployees();
  }

  employeeForm: FormGroup = new FormGroup({
    employeeId: new FormControl(0),
    fullName: new FormControl(""),
    email: new FormControl(""),
    phone: new FormControl(""),
    gender: new FormControl(""),
    dateOfJoining: new FormControl(new Date()),
    employeeType: new FormControl(""),
    salary: new FormControl(""),
    departmentName: new FormControl(""),
    designationName: new FormControl(""),
  })

  getAllEmployees() {
    this.http.get("https://api.freeprojectapi.com/api/EmployeeApp/GetEmployees").subscribe({
      next: (res: any) => {
        this.allEmployees.set(res)
        console.log(this.allEmployees())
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
