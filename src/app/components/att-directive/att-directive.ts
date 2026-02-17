import { CurrencyPipe, JsonPipe, LowerCasePipe, NgClass, NgStyle, SlicePipe, UpperCasePipe } from '@angular/common';
import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-att-directive',
  imports: [NgClass, NgStyle, UpperCasePipe, LowerCasePipe, CurrencyPipe, SlicePipe, JsonPipe],
  templateUrl: './att-directive.html',
  styleUrl: './att-directive.css',
})
export class AttDirective implements OnInit, AfterContentInit,AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {

  div1ClassName = signal<string>("");

  isDiv2Green: boolean = false;

  firstName: string = "Piotr";
  courseName: string = "Angular tutorial";
  amount: number = 123;
  rollNoList: number[] = [11, 12, 13, 14, 15, 16, 17]
  student: any = {
    name: "Piotr",
    city: "Gdańsk",
    state: "Pomorskie"
  }

  constructor() {
    console.log("constructor has been created")
  }

  ngOnInit(): void {
    console.log("ngOnInit has been created")
  }
  
  ngAfterContentInit(): void {
    console.log("ngAfterContentInit has been created")
  }

  ngAfterContentChecked(): void {
    console.log("ngAfterContentChecked has been created")
  }

  ngAfterViewInit(): void {
    console.log("ngAfterViewInit has been created")
  }

  ngAfterViewChecked(): void {
    console.log("ngAfterViewChecked has been created")
  }

  ngOnDestroy(): void {
    console.log("ngOnDestroy has been created")
  }



  toggleBg() {
    this.isDiv2Green = !this.isDiv2Green;
  }


  setBgClass(className: string) {
    this.div1ClassName.set(className)
  };
}
