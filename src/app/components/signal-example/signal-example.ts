import { Component, computed, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from "@angular/router";
import { Summary } from '../summary/summary';

@Component({
  selector: 'app-signal-example',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './signal-example.html',
  styleUrl: './signal-example.css',
})
export class SignalExample {
  firstName: string = "Piotr";
  productName = "Moto";

  courseName = signal<string>("Angular");
  videosNumber = signal<number>(15)
  courseDuration = computed(() => `${this.courseName()} course has ${this.videosNumber()} videos`);

  courseDetail = computed(() => this.courseName() + " " + this.courseDuration());

  testValue = signal("Variable name 1")
  oldValue = "oldValue name 1"

  constructor() {
    this.firstName = "Seba";
    console.log(this.firstName);
    this.courseName.set("React");
    console.log(this.courseName());
    setTimeout(() => {
        // this.testValue.set("Variable name 2")
        this.oldValue = "oldValue name 2"
    }, 3000);
  }


  incrementVideosNumber() {
    this.videosNumber.update((prevValue) => prevValue + 1)
  }

  changeName() {
    this.courseName() === "React" ? this.courseName.set("Angular") : this.courseName.set("React");
  }
}
