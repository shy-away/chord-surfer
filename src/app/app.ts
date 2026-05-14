import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./components/header/header";

@Component({
  selector: 'app-root',
  imports: [Header],
  template: `
    <app-header />
    <p>App</p>
  `,
  styles: [],
})
export class App {
}
