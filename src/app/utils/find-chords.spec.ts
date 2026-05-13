import { Finger } from 'svguitar';
import findChords from './find-chords';

describe('findChords()', () => {
  it('should exist', () => {
    expect(findChords).toBeTruthy();
  });

  it('should return something', () => {
    expect(findChords([0])).toBeTruthy();
  });

  describe('single-note results', () => {
    describe('input: C', () => {
      const shouldContainTarget = (target: Finger) => {
        expect(
          findChords([0]).some((pair) => pair[0] === target[0] && pair[1] === target[1]),
        ).toBeTruthy();
      };

      it('should contain [5, 3]', () => {
        shouldContainTarget([5, 3]);
      });

      it('should contain [6, 8]', () => {
        shouldContainTarget([6, 8]);
      });
    });
  });
});
