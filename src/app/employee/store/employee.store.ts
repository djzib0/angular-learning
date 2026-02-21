import { Injectable, signal } from '@angular/core';
import { EmployeeService } from '../services/employee.service';

@Injectable({
  providedIn: 'root',
})
export class EmployeeStore {

  employees = signal<Employee[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private service: EmployeeService) {};

  loadEmployees() {
    this.loading.set(true);

    this.service.getAll().subscribe({
      next: (res: any) => {
        this.employees.set(res);
        this.loading.set(false);
      }, error: (error: any) => {
        this.error.set("Failed to load employees")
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


