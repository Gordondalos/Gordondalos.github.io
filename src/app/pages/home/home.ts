import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { workCases } from '../proof-of-work/work-cases';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  protected readonly cases = workCases;
}
