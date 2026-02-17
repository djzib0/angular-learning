import { Component, computed, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dynamic-css-class',
  imports: [NgClass, FormsModule],
  templateUrl: './dynamic-css-class.html',
  styleUrl: './dynamic-css-class.css',
})
export class DynamicCssClass {

  classSuffix = signal("");

  isActive = signal<boolean>(false);

  myClassName = computed(() => `bg-${this.classSuffix()}`)

  toggleButtonClass() {
    this.isActive.set(!this.isActive())
  }

}
