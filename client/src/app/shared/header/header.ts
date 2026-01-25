import { Component, inject, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { ChatSessionService } from '../../core/services/chat-session.service';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  @Output() openNav = new EventEmitter<void>();

  private readonly router = inject(Router);
  private readonly chatSession = inject(ChatSessionService);

  openSidebar(): void {
    this.openNav.emit();
  }

  goHome(): void {
    const hadSession = this.chatSession.messages().length > 0;
    this.chatSession.stopSession();
    void this.router.navigate(['/'], {
      queryParams: hadSession ? { ended: 1 } : {},
    });
  }
}
