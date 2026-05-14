import { Finger } from 'svguitar';
import { Note } from '../types/note';
import { Fret, lastFret } from '../types/fret';
import standardTuning from './standard-tuning';
import getNote from './get-note';

const maxStretch: number = 3;

export default function findChords(notes: Note[], maxFret: Fret = lastFret): Array<Finger[]> {
  const candidatesPerString: Array<Finger[]> = new Array(6).fill(undefined).map(() => []);

  for (const targetNote of notes) {
    for (let guitarString: number = 0; guitarString < standardTuning.length; guitarString++) {
      let firstKnownFret: number = (12 - standardTuning[guitarString] + targetNote) % 12;

      for (let fret: number = firstKnownFret; fret <= maxFret; fret += 12) {
        //Note: `guitarString + 1` to convert from 0- to 1-index for correct Finger
        candidatesPerString[guitarString].push([guitarString + 1, fret]);
      }
    }
  }

  notes.sort(); // for comparing in sorted order
  const chords: Array<Finger[]> = [];

  const recursiveBacktrack = (
    currentCandidates: Finger[] = [],
    currentGuitarString: number = -1,
    usedNotes: Note[] = [],
  ) => {
    // base case: beyond maximum guitar string
    if (currentGuitarString >= 6) return;

    // base case: is candidate a solution?
    // Note: algorithm ensures only one of each note.
    if (currentCandidates.length === notes.length) {
      chords.push(currentCandidates);
      return;
    }

    // calculate boundaries of next fret
    const minMaxFrets: number[] = currentCandidates.reduce(
      (acc: number[], e: Finger) => {
        const currentFret: number = e[1] as number;

        if (currentFret > acc[1]) {
          acc[1] = currentFret;
        }

        // don't count open strings when calculating stretch
        if (currentFret !== 0 && currentFret < acc[0]) {
          acc[0] = currentFret;
        }

        return acc;
      },
      [lastFret, 0],
    );

    const currentStretch: number = Math.max(0, minMaxFrets[1] - minMaxFrets[0]);
    const currentAvailableStretch = maxStretch - currentStretch;
    let maxCandidateFret: number = minMaxFrets[1] + currentAvailableStretch;
    let minCandidateFret: number = minMaxFrets[0] - currentAvailableStretch;
    if (maxCandidateFret < minCandidateFret) {
      maxCandidateFret = lastFret;
      minCandidateFret = 0;
    }

    // search next guitar string, and/or skip next guitar string and continue searching
    if (candidatesPerString[currentGuitarString + 1] !== undefined) {
      const nextCandidates: Finger[] = candidatesPerString[currentGuitarString + 1].filter(
        (e: Finger) => {
          if (usedNotes.includes(getNote(e))) return false;

          const currentFret: number = e[1] as number;
          return currentFret <= maxCandidateFret && currentFret >= minCandidateFret;
        },
      );

      for (const nextCandidate of nextCandidates) {
        recursiveBacktrack([...currentCandidates, nextCandidate], currentGuitarString + 1, [
          ...usedNotes,
          getNote(nextCandidate),
        ]);
      }
    }

    recursiveBacktrack(currentCandidates, currentGuitarString + 1, usedNotes);
  };

  recursiveBacktrack();

  // if (notes.length > 1) console.log(chords);

  return chords;
}
