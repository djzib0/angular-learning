import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  courseName: string = "Angular tutorial";
  productPrice: number = 12500;
  maxLength: number = 5;
  minLength: number = 2;
  inputType: string = "text";
  myClassName: string = "myColor";
  selectedCity: string = "";

  constructor() {
  }

  showWelcomeMessage() {
    alert("Welcome to Angular tutorial")
  }

  changeCourseName() {
    this.courseName = "Reactjs Tutorial"
  }

  onCityChange() {
    alert(`city has changed to`)
  }
}
