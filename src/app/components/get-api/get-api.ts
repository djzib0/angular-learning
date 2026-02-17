import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-get-api',
  imports: [],
  templateUrl: './get-api.html',
  styleUrl: './get-api.css',
})
export class GetApi implements OnInit {

  http = inject(HttpClient);
  userList: any[] = [];
  todoList: any[] = [];

  ngOnInit(): void {
    this.getUsers();
    this.getToDos();
  }
  
  getUsers() {
    this.http.get("https://jsonplaceholder.typicode.com/users").subscribe((result: any) => {
      this.userList = result;
    })
  }

  getToDos() {
    this.http.get("https://jsonplaceholder.typicode.com/todos").subscribe((response: any) => {
      this.todoList = response;
    })
  }

}
