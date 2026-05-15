import { Component, computed, effect, input, Signal, signal } from '@angular/core';
import { Chart } from '../chart/chart';
import { Finger } from 'svguitar';
import { Note } from '../../types/note';
import { MatOption, MatSelect, MatFormField, MatLabel } from '@angular/material/select';
import standardTuning from '../../utils/standard-tuning';

@Component({
  selector: 'app-charts',
  imports: [Chart, MatSelect, MatOption, MatFormField, MatLabel],
  template: `
    <div>
      <div id="chartInfoRow">
        <div id="results">
          {{ filteredChords().length }}
          @if (filteredChords().length !== 1) {
            results
          } @else {
            result
          }
        </div>
        <mat-form-field id="lowestNoteSelect">
          <mat-label> Lowest Note: </mat-label>
          <mat-select
            (selectionChange)="setSelectedLowestNote($event.value)"
            [value]="selectedLowestNote()"
          >
            <mat-option [value]="null">Any</mat-option>
            @for (note of selectedNotes(); track note) {
              <mat-option [value]="note">{{ noteNames[note] }}</mat-option>
            }
          </mat-select>
        </mat-form-field>
      </div>
      <div id="chartContainer">
        @for (chord of filteredChords(); track chord.toString()) {
          <app-chart class="chart" [notes]="chord" />
        }
      </div>
    </div>
  `,
  styles: `
    #results {
      text-align: center;
    }

    #chartInfoRow {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 70px;

      > * {
        margin: 0 10%;
      }
    }

    #chartContainer {
      width: calc(100% - 20px);
      margin: 1rem auto;
      padding: 0 15px 30px 5px;
      display: flex;
      justify-content: space-around;
      flex-wrap: wrap;

      height: calc(100vh - 380px);
      overflow-y: scroll;

      border-top: 5px solid var(--mat-sys-primary-fixed-dim);

      > .chart {
        flex: 1;
        min-width: max(20%, 150px);
        max-width: 33.33%;
        margin-top: 5%;
      }
    }
  `,
})
export class Charts {
  noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

  chords = input<Array<Finger[]>>([]);
  selectedNotes = input<Note[]>([]);
  private previousNotes = signal<Note[]>([]);
  selectedLowestNote = signal<Note | null>(null);

  setSelectedLowestNote(note: Note | null) {
    this.selectedLowestNote.set(note);
  }

  ngOnChanges() {
    const currentNote = this.selectedLowestNote();
    const currentNotes = this.selectedNotes();

    if (currentNote !== null) {
      const wasRemoved =
        this.previousNotes().includes(currentNote as Note) &&
        !currentNotes.includes(currentNote as Note);
      if (wasRemoved) this.selectedLowestNote.set(null);
    }

    this.previousNotes.set([...currentNotes]);
  }

  filteredChords = computed<Array<Finger[]>>(() => {
    // sort each chord from lowest (numerically largest) string to highest (numerically smallest)
    this.chords().forEach((chord: Finger[]) => chord.sort((a: Finger, b: Finger) => b[0] - a[0]));

    // sort chords by string ascending, then by fret ascending (disregarding further ties)
    this.chords().sort((a: Finger[], b: Finger[]): number => {
      // if first strings are equal, return lower fret
      if (a[0][0] === b[0][0]) {
        return (a[0][1] as number) - (b[0][1] as number);
      }
      // otherwise, return whichever chord begins with the lower string
      return b[0][0] - a[0][0];
    });

    const note = this.selectedLowestNote();
    if (note === null) return this.chords();
    return this.chords().filter((chord) => {
      const guitarString = chord[0][0];
      const fret = chord[0][1] as number;
      return (standardTuning[guitarString - 1] + fret) % 12 === note;
    });
  });
}
