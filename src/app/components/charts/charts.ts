import { Component, input } from '@angular/core';
import { Chart } from '../chart/chart';
import { Finger } from 'svguitar';

@Component({
  selector: 'app-charts',
  imports: [Chart],
  template: `
    <div>
      <div id="results">{{ chords().length }}
        @if (chords().length !== 1) {
          results
        } @else {
          result
        }
      </div>
      <div id="chartContainer">
        @for (chord of chords(); track chord.toString()) {
          <app-chart class="chart" [notes]="chord" />
        }
      </div>
    </div>
  `,
  styles: `
    #results {
      text-align: center;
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
