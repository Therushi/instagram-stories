// src/app/stories-list/stories-list.ts
import { Component, input, output } from '@angular/core';
import { Story } from '../app';

@Component({
  selector: 'app-stories-list',
  templateUrl: './stories-list.html',
})
export class StoriesList {
  stories = input.required<Story[]>();
  storySelected = output<number>();
}
