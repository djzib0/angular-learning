import { HttpClient } from '@angular/common/http';
import { AfterViewInit, Component, inject, OnChanges, OnInit, signal, SimpleChanges } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user',
  imports: [FormsModule],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User implements OnInit {

  http = inject(HttpClient);

  usersList = signal<any[]>([]);

  userObj: any = {
    userId: 0,
    emailId: "",
    password: "",
    createdDate: "2026-01-05T13:27:53.760Z",
    projectName: "",
    fullName: "",
    mobileNo: "",
    extraId: 0
  }

  editedUser: any = {
    userId: 7567,
    emailId: "",
    password: "",
    createdDate: "2026-01-05T13:27:53.760Z",
    projectName: "",
    fullName: "",
    mobileNo: "",
    extraId: 0
  }

  userIdInput = ""

//   usersList = toSignal(
//   this.http.get<any[]>(
//     'https://api.freeprojectapi.com/api/GoalTracker/getAllUsers'
//   ),
//   { initialValue: [] }
// );


  ngOnInit(): void {
    this.getUsers();
  }


  // ngOnChanges(): void {
  //   this.getUsers();
  // }

  getUsers() {
    this.http.get("https://api.freeprojectapi.com/api/GoalTracker/getAllUsers").subscribe((res: any) => {
      this.usersList.set(res);
    });
  }

  onSaveUser() {
    this.http.post("https://api.freeprojectapi.com/api/GoalTracker/register", this.editedUser).subscribe({
      next:(result) => {
        alert("User Created successfully");
        this.getUsers();
      },
      error: (error) => {
        alert("Error: " + error.error)
      }}
    )
  }

  // onDeleteUser(userId: any) {
  //   this.http.delete(`https://api.freeprojectapi.com/api/GoalTracker/deleteUserById?id=${userId}`).subscribe({
  //     next:(result) => {
  //       alert(`User with id: ${userId} has been deleted`);
  //       this.getUsers();
  //     },
  //     error: (error) => {
  //       alert("Error: " + error.error)
  //     }
  //   })
  // }

  onEdit(userObj: any) {
    this.editedUser = {...userObj}
  }

  onUpdate(updatedUserId: any) {
    console.log(this.editedUser)
    // this.http.put(`https://api.freeprojectapi.com/api/GoalTracker/updateUser?id=${updatedUserId}`, this.editedUser).subscribe({
    //   next:(result) => {
    //     alert("User updated successfully");
    //     this.getUsers();
    //   },
    //   error: (error) => {
    //     alert("Error during PUT: " + error.error)
    //     console.log(error.error)
    //   }
    // })
  }

  onReset() {
    this.userObj = {
      userId: 0,
      emailId: "",
      password: "",
      fullName: "",
      mobileNo: ""
    }
  }
}