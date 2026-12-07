import { NgComponentOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageNavigation } from '../../../page-navigation/page-navigation';
import { methodTopicContent } from '../content/method-topic-content';
import {
  guideTopics,
  methodologyTopics,
  skillTopics,
  MethodTopicSection,
} from '../method-map-topics';

const sections = {
  methodology: { topics: methodologyTopics, backUrl: '/my-method', backLabel: 'К методологии' },
  guides: { topics: guideTopics, backUrl: '/my-method/guides', backLabel: 'К гайдам и статьям' },
  skills: { topics: skillTopics, backUrl: '/my-method/skills', backLabel: 'К скилам' },
};

@Component({
  imports: [RouterLink, PageNavigation, NgComponentOutlet],
  selector: 'app-method-topic',
  templateUrl: './method-topic.html',
})
export class MethodTopic {
  readonly topicId = input.required<string>();
  readonly section = input.required<MethodTopicSection>();
  protected readonly currentSection = computed(() => sections[this.section()]);
  protected readonly topic = computed(() =>
    this.currentSection().topics.find((item) => item.id === this.topicId()),
  );
  protected readonly content = computed(() => {
    const topic = this.topic();
    return topic && methodTopicContent[topic.section][topic.id];
  });
  protected readonly pages = computed(() =>
    this.currentSection().topics.map(({ section, id, title }) => ({
      url: `/my-method/${section}/${id}`,
      title,
    })),
  );
}
