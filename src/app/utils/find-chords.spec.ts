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
    describe('input: C', () => {
      const noteC: Note = 0;
      const shouldContainTarget = (target: Finger) => {
        expect(
          findChords([noteC]).some((pair) => pair[0] === target[0] && pair[1] === target[1]),
        ).toBeTruthy();
      };

      const shouldContainMultipleTargets = (targets: Finger[]) => {
        for (const target of targets) {
          shouldContainTarget(target);
        }
      };

      it('should contain [5, 3]', () => {
        shouldContainTarget([5, 3]);
      });

      it('should contain [6, 8]', () => {
        shouldContainTarget([6, 8]);
      });

      it('should contain both [5, 3] and [6, 8]', () => {
        shouldContainMultipleTargets([
          [5, 3],
          [6, 8],
        ]);
      });

      it('should contain all possible ways to play C', () => {
        shouldContainMultipleTargets([
          [6, 8],
          [5, 3],
          [5, 15],
          [4, 10],
          [3, 5],
          [2, 1],
          [2, 13],
          [1, 8],
        ]);
      })
    });
  });
});
