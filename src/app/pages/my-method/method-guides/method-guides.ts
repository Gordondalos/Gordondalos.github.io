import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { guideTopics } from '../method-map-topics';

@Component({
  imports: [RouterLink],
  selector: 'app-method-guides',
  templateUrl: './method-guides.html',
})
export class MethodGuides {
  protected readonly topics = guideTopics;
}
