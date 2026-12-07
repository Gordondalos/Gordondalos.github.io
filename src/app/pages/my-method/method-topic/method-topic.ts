import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageNavigation } from '../../../page-navigation/page-navigation';
import { guideTopics, methodologyTopics, MethodTopicSection } from '../method-map-topics';

@Component({
  imports: [RouterLink, PageNavigation],
  selector: 'app-method-topic',
  templateUrl: './method-topic.html',
})
export class MethodTopic {
  readonly topicId = input.required<string>();
  readonly section = input.required<MethodTopicSection>();
  private readonly topics = computed(() =>
    this.section() === 'guides' ? guideTopics : methodologyTopics,
  );
  protected readonly topic = computed(() =>
    this.topics().find((item) => item.id === this.topicId()),
  );
  protected readonly pages = computed(() =>
    this.topics().map(({ section, id, title }) => ({ url: `/my-method/${section}/${id}`, title })),
  );
}
