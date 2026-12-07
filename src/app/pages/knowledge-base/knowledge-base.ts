import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { knowledgeResources } from './knowledge-resources';

@Component({
  imports: [RouterLink, NgTemplateOutlet],
  selector: 'app-knowledge-base',
  styleUrl: './knowledge-base.css',
  templateUrl: './knowledge-base.html',
})
export class KnowledgeBase {
  protected readonly resources = knowledgeResources;
}
