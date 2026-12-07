import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { workCases } from '../proof-of-work/work-cases';
import { Responsibilities } from './responsibilities/responsibilities';

@Component({
  imports: [RouterLink, Responsibilities],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  protected readonly cases = workCases;
}
