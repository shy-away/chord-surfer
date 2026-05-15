import { Component } from '@angular/core';
import { MatDialogContent, MatDialogTitle, MatDialogClose } from '@angular/material/dialog';
import { MatAnchor } from '@angular/material/button';

@Component({
  selector: 'app-guide',
  imports: [MatDialogTitle, MatDialogContent, MatDialogClose, MatAnchor],
  template: `
    <div id="dialog">
      <h2 mat-dialog-title>Guide</h2>
      <div mat-dialog-content>
        <p>
          Choose the notes you want in your chord. The app will find all possible ways to play that
          chord on guitar in standard tuning, and you can explore the results.
        </p>
        <p>
          Each chord contains each specified note exactly once. Chords are sorted in order of their
          lowest note.
        </p>
      </div>
      <button mat-button mat-dialog-close>Ok</button>
    </div>
  `,
  styles: `
    #dialog {
      text-align: center;
    }

    button {
      width: 30%;
      margin: 5% auto;
      background-color: var(--mat-sys-surface-container);
    }
  `,
})
export class Guide {}
