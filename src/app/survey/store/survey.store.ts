import { Injectable, signal } from '@angular/core';
import { SurveyType, SurveyUser } from '../models/survey.model';
import { SurveyService } from '../services/survey.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SurveyStore {

  allSurveys = signal<SurveyType[]>([]);
  allUsers = signal<SurveyUser[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor (private service: SurveyService) {};

  loadSurveys() {
    this.loading.set(true);

    this.service.getAllSurveys().subscribe({
      next: (res: any) => {
        this.allSurveys.set(res.data);
        this.loading.set(false);
      },
      error: (error: any) => {
        console.log(error)
        this.error.set("something went wrong");
      }
    })
  }

  loadUsers() {
    this.loading.set(true);

    this.service.getAllUsers().subscribe({
      next: (res: any) => {
        console.log(res)
        this.allUsers.set(res);
        this.loading.set(false);
      },
      error: (error: any) => {
        console.log(error);
        this.error.set("something went wrong during fetching users")
      }
    })
  }
  
}
