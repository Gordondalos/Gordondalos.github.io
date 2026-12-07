import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { automationIllustration, methodMapTopics } from '../method-map-topics';

@Component({
  imports: [RouterLink],
  selector: 'app-method-map',
  styleUrl: './method-map.css',
  templateUrl: './method-map.html',
})
export class MethodMap {
  protected readonly topics = methodMapTopics;
  protected readonly illustration = automationIllustration;
}
