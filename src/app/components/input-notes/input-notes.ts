import { Component, DestroyRef, EventEmitter, inject, Output } from '@angular/core';
import { Note } from '../../types/note';
import { debounceTime, Subject } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

interface PianoKey {
  pitch: Note;
  name: string;
  isBlack: boolean;
  offset?: string; // for offsetting black keys
}

@Component({
  selector: 'app-input-notes',
  imports: [],
  template: `
    <div class="piano-container">
      @for (key of keys; track $index) {
        @if (!key.isBlack) {
          <button
            class="piano-key white-key"
            [class.selected]="selectedNotes.has(key.pitch)"
            (click)="togglePitch(key.pitch)"
          >
            <span class="key-label">{{ key.name }}</span>
          </button>
        } @else {
          <button
            class="piano-key black-key"
            [class.selected]="selectedNotes.has(key.pitch)"
            [style.left]="key.offset"
            (click)="togglePitch(key.pitch)"
          >
            <span class="key-label">{{ key.name }}</span>
          </button>
        }
      }
    </div>
  `,
  styles: `
    .piano-container {
      display: flex;
      position: relative;
      width: 95%;
      max-width: 500px;
      height: 200px;
      margin: 20px auto;
      border: 2px solid #333;
      border-radius: 0 0 8px 8px;
      background: #333;
      overflow: hidden;
    }

    .piano-key {
      cursor: pointer;
      border: 1px solid #ccc;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      padding-bottom: 15px;
      font-weight: bold;
      transition: background-color 0.1s;

      border-radius: 0 0 8px 8px;

      // resets
      outline: none;
      font-family: inherit;

      &.selected {
        background: var(--mat-sys-tertiary);
        color: white;
      }
    }

    .white-key {
      flex: 1;
      background: white;
      color: #333;
      height: 100%;
      z-index: 1;
    }

    .black-key {
      position: absolute;
      top: 0;
      width: calc(100% / 7 * 0.7); // set black key width to 60% of white key width
      height: 60%;
      background: #222;
      color: white;
      z-index: 2; // above white keys
      transform: translateX(-50%);
    }
  `,
})
export class InputNotes {
  keys: PianoKey[] = [
    { pitch: 0, name: 'C', isBlack: false },
    { pitch: 1, name: 'C#', isBlack: true, offset: '14.28%' },
    { pitch: 2, name: 'D', isBlack: false },
    { pitch: 3, name: 'D#', isBlack: true, offset: '28.56%' },
    { pitch: 4, name: 'E', isBlack: false },
    { pitch: 5, name: 'F', isBlack: false },
    { pitch: 6, name: 'F#', isBlack: true, offset: '57.12%' },
    { pitch: 7, name: 'G', isBlack: false },
    { pitch: 8, name: 'G#', isBlack: true, offset: '71.4%' },
    { pitch: 9, name: 'A', isBlack: false },
    { pitch: 10, name: 'A#', isBlack: true, offset: '85.68%' },
    { pitch: 11, name: 'B', isBlack: false },
  ];

  selectedNotes = new Set<Note>();
  @Output() selectedNotesEmitter = new EventEmitter<Note[]>();

  private calculationTrigger = new Subject<void>();
  private destroyRef = inject(DestroyRef);

  ngOnInit() {
    this.calculationTrigger
      .pipe(debounceTime(500), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.sendSelectedNotes();
      });
  }

  togglePitch(pitch: Note) {
    // manage selected notes set
    if (this.selectedNotes.has(pitch)) {
      this.selectedNotes.delete(pitch);
    } else {
      if (this.selectedNotes.size >= 6) return;
      this.selectedNotes.add(pitch);
    }

    this.calculationTrigger.next();
  }

  private sendSelectedNotes() {
    this.selectedNotesEmitter.emit(Array.from(this.selectedNotes));
  }
}
