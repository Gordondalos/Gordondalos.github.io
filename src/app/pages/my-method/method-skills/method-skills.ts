import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-method-skills',
  templateUrl: './method-skills.html',
  styles: `
    .method-text-link.method-skill-link {
      margin: 0 1rem 0.85rem;
    }
  `,
})
export class MethodSkills {}
