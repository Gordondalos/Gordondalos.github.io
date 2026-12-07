import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section',
  templateUrl: './section.html',
})
export class Section {
  readonly heading = input.required<string>();
}
