import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { colvirCase, workCases } from './work-cases';

@Component({
  imports: [RouterLink],
  selector: 'app-proof-of-work',
  styleUrl: './proof-of-work.css',
  templateUrl: './proof-of-work.html',
})
export class ProofOfWork {
  protected readonly cases = [...workCases, colvirCase];
  protected readonly featuredCase = workCases[0];
  protected readonly supportingCases = this.cases.filter((item) => item.id !== 'syrve');
}
