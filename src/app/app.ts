// src/app/app.ts
import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { StoriesList } from './stories-list/stories-list';
import { StoryViewer } from './story-viewer/story-viewer';

export interface Story {
  id: number;
  username: string;
  imageUrl: string;
}

@Component({
  selector: 'app-root',
  imports: [StoriesList, StoryViewer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  stories = signal<Story[]>([]);
  activeIndex = signal<number>(-1);

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<Story[]>('/stories.json').subscribe({
      next: (data) => {
        console.log(data, 'Dats');
        this.stories.set(data);
      },
      error: (err) => console.error('Failed to load stories', err),
    });
  }

  openStory(index: number): void {
    this.activeIndex.set(index);
  }

  navigate(dir: 'prev' | 'next'): void {
    const next = this.activeIndex() + (dir === 'next' ? 1 : -1);
    if (next < 0 || next >= this.stories().length) {
      this.activeIndex.set(-1);
    } else {
      this.activeIndex.set(next);
    }
  }

  closeViewer(): void {
    this.activeIndex.set(-1);
  }
}
