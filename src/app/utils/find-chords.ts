import { Finger } from 'svguitar';
import { Note } from '../types/note';
import { Fret, lastFret } from '../types/fret';

/**
 * Index 0 is not intended for use.
 */
const standardTuning = [0, 4, 11, 7, 2, 9, 4];

export default function findChords(notes: Note[], maxFret: Fret = lastFret): Finger[] {
  const results: Finger[] = [];
  const targetNote = notes[0];

  for (let guitarString: number = 1; guitarString < standardTuning.length; guitarString++) {
    let firstKnownFret = 0;
    while ((firstKnownFret + standardTuning[guitarString]) % 12 !== targetNote) {
      firstKnownFret++;
    }

    for (let fret: number = firstKnownFret; fret <= lastFret; fret += 12) {
      results.push([guitarString, fret]);
    }
  }
  console.log(results);

  return results;
}
