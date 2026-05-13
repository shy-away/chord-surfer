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
      it('should contain [5, 3]', () => {
        const target: Finger = [5, 3];
        expect(
          findChords([0]).some((pair) => pair[0] === target[0] && pair[1] === target[1]),
        ).toBeTruthy();
      });

      it('should contain [6, 8]', () => {
        const target: Finger = [6, 8];
        expect(
          findChords([0]).some((pair) => pair[0] === target[0] && pair[1] === target[1]),
        ).toBeTruthy();
      });
    });
  });
});
