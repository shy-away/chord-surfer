import { Component, ElementRef, inject, input, ViewChild } from '@angular/core';
import { Finger, SVGuitarChord } from 'svguitar';
import getMinMaxFrets from '../../utils/get-min-max-frets';

const repositionFretThreshhold = 4;

@Component({
  selector: 'app-chart',
  imports: [],
  template: ` <div #chartDiv></div> `,
  styles: ``,
})
export class Chart {
  notes = input.required<Finger[]>();
  @ViewChild('chartDiv') chartDiv!: ElementRef<HTMLDivElement>;
  private svg: SVGuitarChord | null = null;

  ngAfterViewInit() {
    this.renderChart();
  }

  private renderChart() {
    const minMaxFrets: number[] = getMinMaxFrets(this.notes());

    let position = minMaxFrets[1] > repositionFretThreshhold ? minMaxFrets[0] : 1;

    const fretAdjustment = position === 1 ? 0 : position - 1;

    const sortedNotes = this.notes().sort((a: Finger, b: Finger) => a[0] - b[0]);
    const fingers: Finger[] = [];

    let hasFingeredStrings = false;
    let j: number = 0;
    for (let i: number = 0; i < 6; i++) {
      if (sortedNotes[j] !== undefined && sortedNotes[j][0] === i + 1) {
        if (sortedNotes[j][1] === 0) {
          fingers[i] = [i + 1, 0];
        } else {
          fingers[i] = [i + 1, (sortedNotes[j][1] as number) - fretAdjustment];
          hasFingeredStrings = true;
        }
        j++;
      } else {
        fingers[i] = [i + 1, 'x'];
      }
    }

    if (!hasFingeredStrings) position = 1;

    // console.log(this.notes(), minFret);

    this.svg = new SVGuitarChord(this.chartDiv.nativeElement)
      .chord({
        barres: [],
        fingers,
      })
      .configure({
        position,
        frets: repositionFretThreshhold,
      });

    this.svg.draw();
  }

  ngOnDestroy() {
    this.svg = null;
  }
}
