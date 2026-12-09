import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { workCases } from './work-cases';

@Component({
  imports: [RouterLink],
  selector: 'app-proof-of-work',
  styleUrl: './proof-of-work.css',
  templateUrl: './proof-of-work.html',
})
export class ProofOfWork {
  protected readonly cases = workCases;
  protected readonly supportingCases = workCases.filter((item) => item.id !== 'syrve');
}
