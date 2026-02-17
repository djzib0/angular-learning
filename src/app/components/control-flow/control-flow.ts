import { Component, computed, Signal, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';

type Student = {
  name: string;
  city: string;
  isActive: boolean;
}

@Component({
  selector: 'app-control-flow',
  imports: [FormsModule],
  templateUrl: './control-flow.html',
  styleUrl: './control-flow.css',
})
export class ControlFlow {

  isParagraphVisible: boolean = false;
  monthName: string = "feb";
  cityList: string[] = ["Gdańsk", "Sopot", "Gdynia"];
  chosenCity: string = "";
  studentList: Student[] = [
    {name: "AAAA", city: "Gdańsk", isActive: false},
    {name: "BBBB", city: "Sopot", isActive: false},
    {name: "CCCC", city: "Sopot", isActive: true},
    {name: "DDDD", city: "Gdynia", isActive: false},
  ]

  signalState = signal<boolean>(false);

  testNumber = signal<number>(0);

  testMessage = computed(() => {
    if (this.testNumber() > 3) {
      return "it's greater than 3"
    } else {
      return ""
    }
  })

  increaseNum() {
    this.testNumber.set(this.testNumber() + 1);
  }

  decreaseNum() {
    this.testNumber.set(this.testNumber() -1 );
  }

  checkCheckbox() {
    this.signalState.set(!this.signalState())
  }

  showP() {
    this.isParagraphVisible = true;
  }

  hideP() {
    this.isParagraphVisible = false;
  }

}
