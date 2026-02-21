import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {

  private apiUrl = "https://api.freeprojectapi.com/api/EmployeeApp"

  constructor(private http: HttpClient) {};

  getAll(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.apiUrl}/GetEmployees`)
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