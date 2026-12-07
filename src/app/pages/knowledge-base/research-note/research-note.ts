import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageNavigation } from '../../../page-navigation/page-navigation';
import { knowledgeArticleLinks } from '../knowledge-resources';
import { researchNotes } from './research-notes';

@Component({
  imports: [RouterLink, NgTemplateOutlet, PageNavigation],
  selector: 'app-research-note',
  styleUrl: './research-note.css',
  templateUrl: './research-note.html',
})
export class ResearchNote {
  readonly noteId = input.required<string>();
  protected readonly note = computed(() => researchNotes.get(this.noteId()));
  protected readonly articleLinks = knowledgeArticleLinks;
}
