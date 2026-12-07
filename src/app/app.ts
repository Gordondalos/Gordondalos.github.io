import { ViewportScroller } from '@angular/common';
import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { sections } from './app.routes';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly sections = sections;
  protected readonly menuOpen = signal(false);
  private readonly siteHeader = viewChild<ElementRef<HTMLElement>>('siteHeader');

  constructor() {
    inject(ViewportScroller).setOffset(() => [
      0,
      (this.siteHeader()?.nativeElement.offsetHeight ?? 0) + 16,
    ]);
  }

  protected closeMenuOnEscape(button: HTMLButtonElement): void {
    if (this.menuOpen()) {
      this.menuOpen.set(false);
      button.focus();
    }
  }
}
