import { Finger } from 'svguitar';
import { Note } from '../types/note';
import { Fret, lastFret } from '../types/fret';

/**
 * Index 0 is not intended for use.
 */
const standardTuning = [0, 4, 11, 7, 2, 9, 4];

export default function findChords(notes: Note[], maxFret: Fret = lastFret): Array<Finger[]> {
  const candidatesPerString: Array<Finger[]> = new Array(6).fill(undefined).map(() => []);

  for (const targetNote of notes) {
    for (let guitarString: number = 1; guitarString < standardTuning.length; guitarString++) {
      let firstKnownFret: number = (12 - standardTuning[guitarString] + targetNote) % 12;

      for (let fret: number = firstKnownFret; fret <= maxFret; fret += 12) {
        candidatesPerString[guitarString - 1].push([guitarString, fret]);
      }
    }
  }

  // TODO: remove when no longer testing individual notes
  // ! This code is meant for when only one note is given and tested for!
  const reudcedCandidates = candidatesPerString.reduce((acc: Array<Finger[]>, e: Finger[]) => {
    e.forEach((finger: Finger) => acc.push([finger]));
    return acc;
  }, []);

  console.log(reudcedCandidates);

  return reudcedCandidates;
}
