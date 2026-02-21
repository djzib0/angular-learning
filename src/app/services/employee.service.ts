import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {

  private apiUrl = "https://api.freeprojectapi.com/api/EmployeeApp";

  constructor(private http: HttpClient) {}

  // get all employees
  getAllEmployees(): Observable<Employee[]> {
    // return this.http.get<Employee[]>(`${this.apiUrl}/GetEmployees`);
    const url = `${this.apiUrl}GetEmployees`;
    console.log('URL:', url);
    return this.http.get<Employee[]>(url);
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