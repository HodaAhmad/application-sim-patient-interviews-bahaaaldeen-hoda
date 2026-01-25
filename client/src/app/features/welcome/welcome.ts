import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import type { ChatSelection } from '../../core/models/chat-selection';
import { LANG_LABEL, MOOD_LABEL, TILES } from './welcome.config';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-welcome',
  standalone: true,
  templateUrl: './welcome.html',
  styleUrl: './welcome.scss',
})
export class Welcome {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly showEndedBanner = signal(false);

  //session end banner
  constructor() {
    const ended = this.route.snapshot.queryParamMap.get('ended');
    if (ended === '1') {
      this.showEndedBanner.set(true);
      setTimeout(() => this.showEndedBanner.set(false), 3000);
    }
  }
  readonly tiles = TILES;
  readonly langLabel = LANG_LABEL;
  readonly moodLabel = MOOD_LABEL;

  start(selection: ChatSelection): void {
    void this.router.navigate(['/chat', selection.lang, selection.mood]);
  }
}
