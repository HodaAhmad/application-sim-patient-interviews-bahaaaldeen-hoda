import { Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../header/header';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, Header, Sidebar],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {
  readonly collapsed = signal(false);
  readonly mobileNavOpen = signal(false);

  private readonly destroyRef = inject(DestroyRef);

  // remember the user’s desktop preference
  private readonly desktopCollapsed = signal(false);

  // track breakpoint
  private readonly isMobile = signal(false);

  constructor() {
    if (typeof window === 'undefined') return;

    const mql = window.matchMedia('(max-width: 768px)');

    const sync = () => {
      this.isMobile.set(mql.matches);

      if (mql.matches) {
        // entering mobile: store desktop setting, then force expanded sidebar content
        this.desktopCollapsed.set(this.collapsed());
        this.collapsed.set(false);
      } else {
        // leaving mobile: close drawer + restore desktop collapse preference
        this.mobileNavOpen.set(false);
        this.collapsed.set(this.desktopCollapsed());
      }
    };

    sync();

    const onChange = () => sync();
    mql.addEventListener?.('change', onChange);
    this.destroyRef.onDestroy(() => {
      mql.removeEventListener?.('change', onChange);
    });
  }

  toggleCollapsed(): void {
    //keep desktopCollapsed in sync
    if (this.isMobile()) return;

    this.collapsed.update((v) => {
      const next = !v;
      this.desktopCollapsed.set(next);
      return next;
    });
  }

  openMobileNav(): void {
    this.mobileNavOpen.set(true);
  }

  closeMobileNav(): void {
    this.mobileNavOpen.set(false);
  }
}
