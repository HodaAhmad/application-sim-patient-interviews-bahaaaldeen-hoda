import { Injectable, signal } from '@angular/core';
import type { ChatMessage } from '../models/chat-message';
import type { Lang, Mood } from '../models/chat-selection';

@Injectable({ providedIn: 'root' })
export class ChatSessionService {
  readonly messages = signal<ChatMessage[]>([]);
  readonly isLoading = signal(false);
  readonly error = signal<string | null>(null);

  startSession(lang: Lang, mood: Mood): void {
    // reset state
    this.messages.set([]);
    this.error.set(null);
    this.isLoading.set(true);

    // mock first message
    const first = this.mockAssistantFirstMessage(lang, mood);
    this.messages.set([{ role: 'assistant', content: first, createdAt: Date.now() }]);
    this.isLoading.set(false);
  }

  sendUserMessage(text: string): void {
    const content = text.trim();
    if (!content) return;

    this.error.set(null);
    this.messages.update((prev) => [...prev, { role: 'user', content, createdAt: Date.now() }]);

    // mock assistant response
    this.isLoading.set(true);
    const reply = this.mockAssistantReply();
    this.messages.update((prev) => [
      ...prev,
      { role: 'assistant', content: reply, createdAt: Date.now() },
    ]);
    this.isLoading.set(false);
  }

  stopSession(): void {
    this.messages.set([]);
    this.isLoading.set(false);
    this.error.set(null);
  }

  private mockAssistantFirstMessage(lang: Lang, mood: Mood): string {
    if (lang === 'de') {
      return mood === 'happy'
        ? 'Hallo! Schön, dass du da bist. Wie kann ich dir heute helfen?'
        : 'Hallo… Wie kann ich dir helfen?';
    }
    return mood === 'happy'
      ? "Hi! I'm glad you're here. How can I help you today?"
      : 'Hi… How can I help you?';
  }

  private mockAssistantReply(): string {
    return 'Got it. Tell me a bit more about that.';
  }
}
