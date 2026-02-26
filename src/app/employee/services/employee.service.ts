import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EmployeeType } from '../models/employee.models';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {

  apiUrl = "https://api.freeprojectapi.com/api/EmployeeApp"

  constructor(private http: HttpClient) {};

  getAllEmployees(): Observable<EmployeeType[]> {
    return this.http.get<EmployeeType[]>(`${this.apiUrl}/GetEmployees`)
  }

  getEmployeeById(id: number): Observable<EmployeeType> {
    return this.http.get<EmployeeType>(`${this.apiUrl}/${id}`)
  }
  
}