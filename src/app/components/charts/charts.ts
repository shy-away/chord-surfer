import { Component, input } from '@angular/core';
import { Note } from '../../types/note';
import { Chart } from '../chart/chart';
import { Finger } from 'svguitar';

@Component({
  selector: 'app-charts',
  imports: [Chart],
  template: `
    <div>
      <div>Results: {{ chords().length }}</div>
      <div id="chartContainer">
        @for (chord of chords(); track $index) {
          <app-chart class="chart" [notes]="chord" />
        }
      </div>
    </div>
  `,
  styles: `
    #chartContainer {
      width: 95%;
      margin: 1rem auto;
      padding: 10px;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;

      > .chart {
        min-width: 30%;
        max-width: 30%;
      }
    }
  `,
})
export class Charts {
  chords = input<Array<Finger[]>>([]);

  ngOnChanges() {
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

    console.log(this.chords());
  }
}
