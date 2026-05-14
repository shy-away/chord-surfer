import { Component } from '@angular/core';
import { MatDialogContent, MatDialogTitle, MatDialogClose } from '@angular/material/dialog';
import { MatAnchor } from '@angular/material/button';

@Component({
  selector: 'app-guide',
  imports: [MatDialogTitle, MatDialogContent, MatDialogClose, MatAnchor],
  template: `
    <h2 mat-dialog-title>Guide</h2>
    <div mat-dialog-content>
      Choose the notes you want in your chord. The app will find all possible ways to play that
      chord on guitar in standard tuning, and you can explore the results.
    </div>
    <button mat-button mat-dialog-close>Ok</button>
  `,
  styles: `
    button {
      width: 30%;
      margin: 5% auto;
    }
  `,
})
export class Guide {}
