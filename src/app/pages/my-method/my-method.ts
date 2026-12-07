import { Component, ViewEncapsulation, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet, isActive } from '@angular/router';
import { methodNavigation } from './method-navigation';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-my-method',
  styleUrl: './my-method.css',
  templateUrl: './my-method.html',
  encapsulation: ViewEncapsulation.None,
})
export class MyMethod {
  protected readonly methodologyTopicActive = isActive('/my-method/methodology', inject(Router));
  protected readonly links = methodNavigation;
}
