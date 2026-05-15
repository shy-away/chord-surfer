import { Component, signal } from '@angular/core';
import { Header } from './components/header/header';
import { Charts } from './components/charts/charts';
import { Finger } from 'svguitar';
import findChords from './utils/find-chords';
import { InputNotes } from './components/input-notes/input-notes';
import { Note } from './types/note';

@Component({
  selector: 'app-root',
  imports: [Header, Charts, InputNotes],
  template: `
    <app-header />
    <app-input-notes (selectedNotesEmitter)="receiveNotes($event)" />
    <app-charts [chords]="chords()" [selectedNotes]="notes()" />
  `,
  styles: [],
})
export class App {
  chords = signal<Array<Finger[]>>([]);
  notes = signal<Note[]>([]);

  receiveNotes(notes: Note[]) {
    this.notes.set(notes);
    this.chords.set(findChords(notes));
  }
}
