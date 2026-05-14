import { Finger } from 'svguitar';
import findChords from './find-chords';
import { Note } from '../types/note';
import { Fret } from '../types/fret';
import getNote from './get-note';

describe('findChords()', () => {
  it('should exist', () => {
    expect(findChords).toBeTruthy();
  });

  it('should return something', () => {
    expect(findChords([0])).toBeTruthy();
  });

  describe('single-note inputs', () => {
    const shouldContainTarget = (note: Note, target: Finger) => {
      expect(
        findChords([note]).some((chord: Finger[]) => {
          return chord.some((finger: Finger) => finger[0] === target[0] && finger[1] === target[1]);
        }),
      ).toBeTrue();
    };

    const shouldContainMultipleTargets = (note: Note, targets: Finger[]) => {
      for (const target of targets) {
        shouldContainTarget(note, target);
      }
    };

    const shouldContainOnlySpecifiedTargets = (note: Note, targets: Finger[], maxFret?: Fret) => {
      const foundChords: Array<Finger[]> = findChords([note], maxFret);
      const flattened: Finger[] = foundChords.reduce((acc: Finger[], chord: Finger[]) => {
        chord.forEach((finger: Finger) => acc.push(finger));
        return acc;
      }, []);

      expect(flattened.sort()).toEqual(targets.sort());
    };

    describe('input: C', () => {
      const noteC: Note = 0;

      it('should contain [5, 3]', () => {
        shouldContainTarget(noteC, [5, 3]);
      });

      it('should contain [6, 8]', () => {
        shouldContainTarget(noteC, [6, 8]);
      });

      it('should contain both [5, 3] and [6, 8]', () => {
        shouldContainMultipleTargets(noteC, [
          [5, 3],
          [6, 8],
        ]);
      });

      it('should only contain all possible ways to play C', () => {
        shouldContainOnlySpecifiedTargets(noteC, [
          [6, 8],
          [5, 3],
          [5, 15],
          [4, 10],
          [3, 5],
          [2, 1],
          [2, 13],
          [1, 8],
        ]);
      });

      it('should only contain all possible ways to play C up to fret 5', () => {
        shouldContainOnlySpecifiedTargets(
          noteC,
          [
            [5, 3],
            [3, 5],
            [2, 1],
          ],
          5,
        );
      });
    });

    describe('input: E', () => {
      const noteE: Note = 4;

      it('should contain [1, 0]', () => {
        shouldContainTarget(noteE, [1, 0]);
      });

      it('should contain [6, 0]', () => {
        shouldContainTarget(noteE, [6, 0]);
      });

      it('should contain both [1, 0] and [6, 0]', () => {
        shouldContainMultipleTargets(noteE, [
          [1, 0],
          [6, 0],
        ]);
      });

      it('should only contain all possible ways to play E', () => {
        shouldContainOnlySpecifiedTargets(noteE, [
          [6, 0],
          [6, 12],
          [5, 7],
          [4, 2],
          [4, 14],
          [3, 9],
          [2, 5],
          [1, 0],
          [1, 12],
        ]);
      });

      it('should only contain all possible ways to play E up to fret 5', () => {
        shouldContainOnlySpecifiedTargets(
          noteE,
          [
            [1, 0],
            [2, 5],
            [4, 2],
            [6, 0],
          ],
          5,
        );
      });
    });
  });

  describe('multi-note inputs', () => {
    const containsOnlySpecifiedNotes = (notes: Note[], maxFret?: Fret) => {
      const results: Array<Finger[]> = findChords(notes, maxFret);

      for (const chord of results) {
        if (maxFret) expect(chord.every((e) => (e[1] as Fret) <= maxFret));

        const notesOfChord: Note[] = chord.map((e) => {
          return getNote(e);
        });

        expect(notesOfChord.length === notes.length).toBeTrue();

        for (const note of notes) {
          expect(notesOfChord.includes(note)).toBeTrue();
        }
      }
    };

    it("[0, 4] should return pairs of only C's and E's", () => {
      containsOnlySpecifiedNotes([0, 4]);
    });

    it("[0, 4, 7] should return triples of only C's, E's, and G's", () => {
      containsOnlySpecifiedNotes([0, 4, 7]);
    });

    it('[4, 10, 2, 7, 6] (Em9b5)', () => {
      containsOnlySpecifiedNotes([4, 10, 2, 7, 6]);
    });

    it('[1, 5, 8, 10, 0, 3] (C#maj9add6)', () => {
      containsOnlySpecifiedNotes([1, 5, 8, 10, 0, 3]);
    });

    it('[0, 4, 7] (Cmaj) below fret 3', () => {
      containsOnlySpecifiedNotes([0, 4, 7], 3);
    });
  });
});
