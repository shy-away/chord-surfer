import { Finger } from 'svguitar';
import { lastFret } from '../types/fret';

/**
 * Search the given Finger[] for the minimum and maximum frets, regardless of strings.
 * @param fingers The Finger[] to search
 * @returns An array of shape [minFret, maxFret]
 */
export default function getMinMaxFrets(fingers: Finger[]): number[] {
  return fingers.reduce(
    (acc: number[], e: Finger) => {
      const currentFret = e[1] as number;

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
}
