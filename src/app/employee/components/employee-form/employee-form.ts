import { Component } from '@angular/core';
import { ReactiveForm } from '../../../components/reactive-form/reactive-form';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-employee-form',
  imports: [ReactiveForm],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm {

  employeeForm: FormGroup = new FormGroup({
    employeeId: new FormControl(0),
    fullName: new FormControl("", [Validators.required, Validators.minLength(1)]),
    email: new FormControl("", [Validators.required, Validators.email()),
    phone: string,
    gender: string,
    dateOfJoining: 2026-03-01T08:17:20.701Z,
    departmentId: 0,
    designationId: 0,
    employeeType: string,
    salary: 0
  })

}
