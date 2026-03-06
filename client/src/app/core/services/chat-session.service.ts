import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import type { ChatMessage } from '../models/chat-message';
import type { Lang, Mood } from '../models/chat-selection';

@Injectable({ providedIn: 'root' })
export class ChatSessionService {
  private readonly http = inject(HttpClient);

  readonly messages = signal<ChatMessage[]>([]);
  readonly isLoading = signal(false);
  readonly error = signal<string | null>(null);

  private lang!: Lang;
  private mood!: Mood;

  readonly showThinking = signal(false);

  //start
  startSession(lang: Lang, mood: Mood): void {
    this.lang = lang;
    this.mood = mood;

    this.messages.set([]);
    this.error.set(null);

    // First assistant message
    this.sendToApi([]);
  }

  //message sending
  sendUserMessage(text: string): void {
    const content = text.trim();
    if (!content) return;

    this.messages.update((prev) => [...prev, { role: 'user', content, createdAt: Date.now() }]);

    this.sendToApi(this.messages());
  }

  //end session
  stopSession(): void {
    this.messages.set([]);
    this.error.set(null);
    this.isLoading.set(false);
    this.showThinking.set(false);
  }

  //API call
  private sendToApi(messages: ChatMessage[]): void {
    this.isLoading.set(true);
    this.error.set(null);

    const thinkingTimer = setTimeout(() => {
      if (this.isLoading()) this.showThinking.set(true);
    }, 200);

    this.http
      .post<{ reply: string }>('http://localhost:3001/api/chat', {
        messages: messages.map(({ role, content }) => ({ role, content })),
        lang: this.lang,
        mood: this.mood,
      })
      .subscribe({
        next: (res) => {
          clearTimeout(thinkingTimer);
          this.showThinking.set(false);

          this.messages.update((prev) => [
            ...prev,
            { role: 'assistant', content: res.reply, createdAt: Date.now() },
          ]);
          this.isLoading.set(false);
        },
        error: () => {
          clearTimeout(thinkingTimer);
          this.showThinking.set(false);
          this.error.set('Something went wrong.');
          this.isLoading.set(false);
        },
      });
  }
}
