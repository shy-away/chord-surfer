import { Component, signal } from '@angular/core';
import { Header } from "./components/header/header";
import { Charts } from "./components/charts/charts";
import { Finger } from 'svguitar';
import findChords from './utils/find-chords';

@Component({
  selector: 'app-root',
  imports: [Header, Charts],
  template: `
    <app-header />
    <app-charts [chords]="chords()" />
  `,
  styles: [],
})
export class App {
  chords = signal<Array<Finger[]>>(findChords([0, 4, 7, 10]));
}
