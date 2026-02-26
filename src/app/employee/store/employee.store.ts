import { Injectable, signal } from '@angular/core';
import { EmployeeType } from '../models/employee.models';
import { EmployeeService } from '../services/employee.service';

@Injectable({
  providedIn: 'root',
})
export class EmployeeStore {

  allEmployees = signal<EmployeeType[] | null>(null);
  employee = signal<EmployeeType | null>(null);
  employeeId = signal<number | null>(null);

  loading = signal(false);

  constructor(private service: EmployeeService) {};

  loadAllEmployees() {
    this.loading.set(true);

    this.service.getAllEmployees().subscribe({
      next: (res: any) => {
        console.log(res)
        this.allEmployees.set(res);
        this.loading.set(false);
      },
      error: (error: any) => {
        console.log(error)
      }
    })
  }

  loadEmployeeById(employeeId: number) {
    this.loading.set(true);

    this.service.getEmployeeById(employeeId).subscribe({
      next: (res: any) => {
        this.employee.set(res);
        this.loading.set(false);
      },
      error: (error: any) => {
        console.log("couldn't fetch employee details")
      }
    })
  }

  
}
