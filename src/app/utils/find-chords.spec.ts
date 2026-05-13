import { Finger } from 'svguitar';
import findChords from './find-chords';
import { Note } from '../types/note';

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
        findChords([note]).some((pair) => pair[0] === target[0] && pair[1] === target[1]),
      ).toBeTruthy();
    };

    const shouldContainMultipleTargets = (note: Note, targets: Finger[]) => {
      for (const target of targets) {
        shouldContainTarget(note, target);
      }
    };
    
    const shouldContainOnlySpecifiedTargets = (note: Note, targets: Finger[]) => {
      expect(findChords([note]).sort()).toEqual(targets.sort());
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
    });
  });
});
