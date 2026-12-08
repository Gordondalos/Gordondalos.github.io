import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { methodologyTopics } from '../method-map-topics';

@Component({
  imports: [RouterLink],
  selector: 'app-methodology',
  templateUrl: './methodology.html',
  styles: `
    :host { display: block; min-width: 0; }
    .flow-section h3 { margin-top: 1.6rem; font-size: 1.15rem; }
    .flow-section p, .flow-section li, .method-intro > p:not(.method-lead) { max-width: 85ch; }
    .flow-section li { margin: 0.45rem 0; }
    .flow-section code, .method-intro code { overflow-wrap: anywhere; }
    .flow-table-wrap { overflow-x: auto; margin: 1.2rem 0; }
    table { width: 100%; border-collapse: collapse; font-size: 0.95rem; }
    th, td { padding: 0.65rem 0.75rem; text-align: left; vertical-align: top; border: 1px solid var(--line); }
    th { background: var(--page); font-weight: 650; }
    pre { overflow-x: auto; white-space: pre-wrap; overflow-wrap: anywhere; padding: 1rem; background: var(--page); border: 1px solid var(--line); margin: 1rem 0; }
    .flow-section h3 { scroll-margin-top: calc(var(--header-height) + 1rem); }
  `,
})
export class Methodology {
  protected readonly topics = methodologyTopics;
}
