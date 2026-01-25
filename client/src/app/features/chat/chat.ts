import { Component, computed, effect, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ChatSessionService } from '../../core/services/chat-session.service';
import type { Lang, Mood } from '../../core/models/chat-selection';

@Component({
  selector: 'app-chat',
  standalone: true,
  templateUrl: './chat.html',
  styleUrl: './chat.scss',
})
export class Chat {
  private readonly route = inject(ActivatedRoute);
  readonly session = inject(ChatSessionService);

  readonly input = signal('');

  readonly lang = computed(() => this.route.snapshot.paramMap.get('lang') as Lang);
  readonly mood = computed(() => this.route.snapshot.paramMap.get('mood') as Mood);

  constructor() {
    // auto-start session when entering chat
    effect(() => {
      const lang = this.lang();
      const mood = this.mood();
      this.session.startSession(lang, mood);
    });
  }

  send(): void {
    this.session.sendUserMessage(this.input());
    this.input.set('');
  }
}
