import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ArticleLink {
  readonly url: string;
  readonly title: string;
}

@Component({
  imports: [RouterLink],
  selector: 'app-page-navigation',
  styleUrl: './page-navigation.css',
  templateUrl: './page-navigation.html',
})
export class PageNavigation {
  readonly pages = input.required<readonly ArticleLink[]>();
  readonly currentUrl = input.required<string>();

  protected readonly neighbors = computed(() => {
    const pages = this.pages();
    const index = pages.findIndex((page) => page.url === this.currentUrl());

    return {
      previous: pages[index - 1],
      next: index < 0 ? undefined : pages[index + 1],
    };
  });
}
