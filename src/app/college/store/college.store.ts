import { Injectable, signal } from '@angular/core';
import { CollegeUser } from '../models/college.model';
import { Observable } from 'rxjs';
import { CollegeService } from '../services/college.service';

@Injectable({
  providedIn: 'root',
})
export class CollegeStore {

  allUsers = signal<CollegeUser[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);
  selectedUser = signal<CollegeUser | null>(null);

  constructor (private service: CollegeService) {}

  loadUsers() {
    this.loading.set(true);

    this.service.getAllUsers().subscribe({
      next: (res: any) => {
        this.allUsers.set(res.data);
        this.loading.set(false);
      },
      error: (error: any) => {
        console.log(error)
        this.error.set("something went wrong")
      }
    })
  }

  setSelectedUser(user: CollegeUser | null) {
    this.selectedUser.set(user);
    console.log("clicked", user)
  }
  
}
