import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SurveyType, SurveyUser } from '../models/survey.model';

@Injectable({
  providedIn: 'root',
})
export class SurveyService {

  apiUrl = "https://api.freeprojectapi.com/api/Survey"

  constructor (private http: HttpClient) {};

  getAllSurveys(): Observable<SurveyType[]> {
    return this.http.get<SurveyType[]>(`${this.apiUrl}/GetAllSurveys`)
  }

  getAllUsers(): Observable<SurveyUser[]> {
    return this.http.get<SurveyUser[]>(`${this.apiUrl}/getAllUsers`)
  }
}
