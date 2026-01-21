import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import type { ChatSelection } from '../../core/models/chat-selection';
import { LANG_LABEL, MOOD_LABEL, TILES } from './welcome.config';

@Component({
  selector: 'app-welcome',
  standalone: true,
  templateUrl: './welcome.html',
  styleUrl: './welcome.scss',
})
export class Welcome {
  private readonly router = inject(Router);

  readonly tiles = TILES;
  readonly langLabel = LANG_LABEL;
  readonly moodLabel = MOOD_LABEL;

  start(selection: ChatSelection): void {
    void this.router.navigate(['/chat', selection.lang, selection.mood]);
  }
}
