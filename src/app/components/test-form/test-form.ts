import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
// import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-test-form',
  imports: [DatePipe, ReactiveFormsModule],
  templateUrl: './test-form.html',
  styleUrl: './test-form.css'
})
export class TestForm {
  
  http = inject(HttpClient);
  allEmployees = signal<Employee[]>([]);
  allDepartments = signal<Designation[]>([]);
  isEdited = signal<boolean>(false);

  testEmployee = {
    employeeId: 0,
    fullName: "Test User 3",
    email: "test@test1.com",
    phone: "123456789",
    gender: "male",
    dateOfJoining: new Date().toISOString(),
    departmentId: 1,
    designationId: 1,
    employeeType: "Contract",
    salary: 20000
  };

  employeeForm: FormGroup = new FormGroup({
    employeeId: new FormControl(""),
    fullName: new FormControl(""),
    email: new FormControl(""),
    phone: new FormControl(""),
    gender: new FormControl("male"),
    dateOfJoining: new FormControl("2026-02-01"),
    employeeType: new FormControl("Contract"),
    salary: new FormControl(20000),
    departmentId: new FormControl(0),
    designationId: new FormControl(0),
  })

  ngOnInit(): void {
    this.getAllEmployees();
    this.getAllDepartments();
  }

  getAllEmployees() {
    this.http.get("https://api.freeprojectapi.com/api/EmployeeApp/GetEmployees").subscribe({
        next: (res: any) => {
          console.log(res)
        this.allEmployees.set(res)
      },
      error: (error: any) => {
        console.log(error.error.message)
      }
    })
  }

  getAllDepartments() {
    this.http.get("https://api.freeprojectapi.com/api/EmployeeApp/GetDepartments").subscribe({
      next: (res: {departmentId: number; departmentName: string} | any) => {
        console.log(res)
        this.allDepartments.set(res);
      },
      error: (error: any) => {
        console.log(error.error.message)
      }
    })
  }

  onSaveEmployee() {
    this.http.post("https://api.freeprojectapi.com/api/EmployeeApp/CreateEmployee", {
      employeeId: 0,
      fullName: this.employeeForm.get('fullName')?.value,
      email: "test@test1.com",
      phone: "123456789",
      gender: "male",
      dateOfJoining: new Date().toISOString(),
      departmentId: 1,
      designationId: 1,
      employeeType: "Contract",
      salary: 20000
    }).subscribe({
      next: (res: any) => {
        console.log(res);
        this.getAllEmployees();
      }
    })
    console.log("saving form data")
  }

  onEditEmployee(data: any) {
    this.isEdited.set(true);
      this.employeeForm.patchValue(
        {fullName: data.fullName}
      )  
    }

  updateEmployee() {
    console.log("updating employee")
  }
}

export type Employee = {
  employeeId: number;
  fullName: string;
  email: string;
  phone: string;
  gender: string;
  dateOfJoining: string;
  employeeType: string;
  salary: number;
  departmentName: string;
  designationName: string;
};

export type Designation = {
  departmentId: number;
  departmentName: string;
}

