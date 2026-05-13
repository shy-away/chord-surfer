import { Finger } from 'svguitar';
import { Note } from '../types/note';
import { Fret, lastFret } from '../types/fret';

/**
 * Index 0 is not intended for use.
 */
const standardTuning = [0, 4, 11, 7, 2, 9, 4];

export default function findChords(notes: Note[], maxFret: Fret = lastFret): Finger[] {
  const results: Finger[] = [];
  
  for (let i: number = 1; i < standardTuning.length; i++) {
    for (let j: number = 12 - standardTuning[i]; j <= lastFret; j += 12) {
      results.push([i, j]);
    }
  }

  return results;
}
