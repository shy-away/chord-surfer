import { Component, inject, signal } from '@angular/core';
import { MatButton, MatFabButton, MatMiniFabButton } from '@angular/material/button';
import { MatRipple } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { Guide } from '../guide/guide';
import { MatToolbar } from '@angular/material/toolbar';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-header',
  imports: [MatRipple, MatToolbar, MatIcon, MatMiniFabButton],
  template: `
    <mat-toolbar>
      <nav>
        <span id="title">{{ title() }}</span>
        <!-- <span id="spacer"></span> -->
        <button id="guide" matMiniFab matRipple (click)="openDialog()" aria-label="Guide">
          <mat-icon>help</mat-icon>
        </button>
      </nav>
    </mat-toolbar>
  `,
  styles: `
    mat-toolbar {
      background-color: var(--mat-sys-primary-container);

      > nav {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
      }
    }

    #spacer {
      flex: 1 1 auto;
    }
  `,
})
export class Header {
  title = signal<string>('Chord Surfer');
  guide = inject(MatDialog);

  openDialog(): void {
    this.guide.open(Guide);
  }
}
