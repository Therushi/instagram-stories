// src/app/story-viewer/story-viewer.ts
import {
  Component,
  input,
  output,
  signal,
  OnChanges,
  OnDestroy,
} from '@angular/core';
import { Story } from '../app';

@Component({
  selector: 'app-story-viewer',
  templateUrl: './story-viewer.html',
})
export class StoryViewer implements OnChanges, OnDestroy {
  stories = input.required<Story[]>();
  activeIndex = input.required<number>();

  navigate = output<'prev' | 'next'>();
  close = output<void>();

  progress = signal(0);
  imageLoaded = signal(false);

  private timer: ReturnType<typeof setInterval> | null = null;

  get currentStory(): Story {
    return this.stories()[this.activeIndex()];
  }

  ngOnChanges(): void {
    this.imageLoaded.set(false);
    this.startTimer();
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  onImageLoad(): void {
    this.imageLoaded.set(true);
  }

  onTap(event: MouseEvent): void {
    const mid = window.innerWidth / 2;
    event.clientX < mid ? this.navigate.emit('prev') : this.navigate.emit('next');
  }

  private startTimer(): void {
    this.clearTimer();
    this.progress.set(0);

    this.timer = setInterval(() => {
      const next = this.progress() + 2;
      if (next >= 100) {
        this.clearTimer();
        this.navigate.emit('next');
      } else {
        this.progress.set(next);
      }
    }, 100);
  }

  private clearTimer(): void {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
}
