import { Component, computed, effect, inject, signal, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ChatSessionService } from '../../core/services/chat-session.service';
import { isLang, isMood } from '../../core/utils/chat-selection.utils';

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

  readonly lang = computed(() => {
    const v = this.route.snapshot.paramMap.get('lang');
    return isLang(v) ? v : 'en';
  });

  readonly mood = computed(() => {
    const v = this.route.snapshot.paramMap.get('mood');
    return isMood(v) ? v : 'happy';
  });

  @ViewChild('bottom') bottom?: ElementRef<HTMLElement>;

  constructor() {
    // 1) auto-start session when entering chat
    effect(() => {
      const lang = this.lang();
      const mood = this.mood();
      this.session.startSession(lang, mood);
    });

    // 2) auto-scroll when messages change
    effect(() => {
      void this.session.messages().length;

      queueMicrotask(() => {
        this.bottom?.nativeElement.scrollIntoView({
          behavior: 'smooth',
          block: 'end',
        });
      });
    });
  }

  send(): void {
    this.session.sendUserMessage(this.input());
    this.input.set('');
  }
}
