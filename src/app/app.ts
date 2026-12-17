import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  Injector,
  afterNextRender,
  effect,
  inject,
  signal,
} from '@angular/core';

import * as content from './content';

@Component({
  selector: 'app-root',
  imports: [NgOptimizedImage],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);

  protected readonly c = content;
  protected readonly ui = content.ui;
  protected readonly lang = signal<content.Lang>(
    this.document.defaultView?.navigator.language.startsWith('es') ? 'es' : 'en',
  );

  /** Freelance project whose photos are open in the viewer. */
  protected readonly viewing = signal<content.Project | null>(null);

  constructor() {
    effect(() => (this.document.documentElement.lang = this.lang()));
  }

  protected toggleLang(): void {
    this.lang.update((lang) => (lang === 'es' ? 'en' : 'es'));
  }

  protected openPhoto(project: content.Project, index: number, viewer: HTMLDialogElement): void {
    this.viewing.set(project);
    viewer.showModal();
    afterNextRender(
      () => {
        const track = viewer.querySelector<HTMLElement>('[data-track]')!;
        // Focused so the arrow keys move between photos.
        track.focus();
        track.children[index].scrollIntoView({ behavior: 'instant', block: 'nearest' });
      },
      { injector: this.injector },
    );
  }

  /** Moves a carousel one screen, wrapping around at either end. Scroll snapping does the alignment. */
  protected page(track: HTMLElement, direction: 1 | -1): void {
    const end = track.scrollWidth - track.clientWidth;
    const from = track.scrollLeft;
    const atEdge = direction === 1 ? from >= end - 2 : from <= 2;
    const wrapped = direction === 1 ? 0 : end;
    track.scrollTo({ left: atEdge ? wrapped : from + direction * track.clientWidth * 0.8 });
  }

  protected domain(url: string): string {
    return new URL(url).host.replace('www.', '');
  }
}
