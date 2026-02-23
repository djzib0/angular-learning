import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CollegeUser } from '../models/college.model';

@Injectable({
  providedIn: 'root',
})
export class CollegeService {

  apiUrl = "https://api.freeprojectapi.com/api/CollegeProject"

  constructor (private http: HttpClient) {};

  getAllUsers(): Observable<CollegeUser[]> {
    return this.http.get<CollegeUser[]>(`${this.apiUrl}/GetAllUsers`)
  }
  
}
