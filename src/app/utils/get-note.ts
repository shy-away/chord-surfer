import { Finger } from 'svguitar';
import { Note } from '../types/note';
import { Fret } from '../types/fret';
import standardTuning from './standard-tuning';

export default function getNote(f: Finger): Note {
  return ((standardTuning[f[0] - 1] + (f[1] as Fret)) % 12) as Note;
}
