import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { methodGroups } from '../method-flow';
import { methodologyTopics } from '../method-map-topics';

@Component({
  imports: [RouterLink],
  selector: 'app-methodology',
  templateUrl: './methodology.html',
})
export class Methodology {
  protected readonly groups = methodGroups;
  protected readonly topics = methodologyTopics;
}
