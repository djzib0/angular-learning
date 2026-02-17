import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-summary',
  imports: [FormsModule],
  templateUrl: './summary.html',
  styleUrl: './summary.css',
})
export class Summary {
  userName: string = "Piotr";
  userAge: number = 42;

  className: string = "spanArial";
  secondClass: string = "spanBlack"

  firstName = signal<string>("Piotr");
  lastName = signal<string>("Sabatura");

  fullName = computed(() => `${this.firstName()} ${this.lastName()}`)

  changeName() {
    this.firstName() === "Peter" ? this.firstName.set("Piotr") : this.firstName.set("Peter");
  }



}
