import { Injectable, signal } from '@angular/core';
import { EmployeeType } from '../models/employee.models';
import { EmployeeService } from '../services/employee.service';

@Injectable({
  providedIn: 'root',
})
export class EmployeeStore {

  allEmployees = signal<EmployeeType[] | null>(null);
  loading = signal(false);

  constructor(private service: EmployeeService) {};

  loadAllEmployees() {
    this.loading.set(true);

    this.service.getAllEmployees().subscribe({
      next: (res: any) => {
        console.log(res)
        this.allEmployees.set(res);
      },
      error: (error: any) => {
        console.log(error)
      }
    })
  }

  
}
