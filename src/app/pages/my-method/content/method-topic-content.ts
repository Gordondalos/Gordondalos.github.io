import { Component, type Type } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { MethodTopicSection } from '../method-map-topics';

@Component({
  selector: 'app-method-guides-introduction',
  templateUrl: './guides/introduction.html',
})
class MethodGuidesIntroduction {}

@Component({
  imports: [RouterLink],
  selector: 'app-method-guides-harness',
  styleUrls: [
    './guides/harness.css',
    './guides/harness-diagrams.css',
    './guides/harness-note.css',
    './guides/harness-trees.css',
  ],
  templateUrl: './guides/harness.html',
})
class MethodGuidesHarness {}

@Component({
  imports: [RouterLink],
  selector: 'app-method-guides-agents-md',
  styleUrl: './guides/guide-article.css',
  templateUrl: './guides/agents-md.html',
})
class MethodGuidesAgentsMd {}

@Component({
  imports: [RouterLink],
  selector: 'app-method-guides-antislop',
  styleUrl: './guides/guide-article.css',
  templateUrl: './guides/antislop.html',
})
class MethodGuidesAntislop {}

@Component({
  imports: [RouterLink],
  selector: 'app-method-guides-token-budget',
  styleUrls: ['./guides/guide-article.css', './guides/token-budget.css'],
  templateUrl: './guides/token-budget.html',
})
class MethodGuidesTokenBudget {}

@Component({
  selector: 'app-method-methodology-introduction',
  templateUrl: './methodology/methodology-introduction.html',
})
class MethodologyIntroduction {}

@Component({
  selector: 'app-method-methodology-definition',
  templateUrl: './methodology/definition.html',
})
class MethodologyDefinition {}

@Component({
  selector: 'app-method-methodology-testing',
  templateUrl: './methodology/testing.html',
})
class MethodologyTesting {}

@Component({
  selector: 'app-method-methodology-planning',
  templateUrl: './methodology/planning.html',
})
class MethodologyPlanning {}

@Component({
  selector: 'app-method-methodology-delivery',
  templateUrl: './methodology/delivery.html',
})
class MethodologyDelivery {}

@Component({
  selector: 'app-method-methodology-review-and-testing',
  templateUrl: './methodology/review-and-testing.html',
})
class MethodologyReviewAndTesting {}

@Component({
  selector: 'app-method-methodology-acceptance',
  templateUrl: './methodology/acceptance.html',
})
class MethodologyAcceptance {}

@Component({
  selector: 'app-method-methodology-retrospective',
  templateUrl: './methodology/retrospective.html',
})
class MethodologyRetrospective {}

@Component({
  selector: 'app-method-methodology-working-with-errors',
  templateUrl: './methodology/working-with-errors.html',
})
class MethodologyWorkingWithErrors {}

@Component({
  selector: 'app-method-guides-quality-metrics',
  templateUrl: './guides/quality-metrics.html',
})
class MethodGuidesQualityMetrics {}

@Component({
  selector: 'app-method-guides-production-monitoring',
  templateUrl: './guides/production-monitoring.html',
})
class MethodGuidesProductionMonitoring {}

@Component({
  selector: 'app-method-guides-automation-then-and-now',
  templateUrl: './guides/automation-then-and-now.html',
})
class MethodGuidesAutomationThenAndNow {}

@Component({
  selector: 'app-method-skill-razobrat-zadachu',
  templateUrl: './skills/razobrat-zadachu.html',
})
class MethodSkillRazobratZadachu {}

@Component({
  selector: 'app-method-skill-opisat-povedenie',
  templateUrl: './skills/opisat-povedenie.html',
})
class MethodSkillOpisatPovedenie {}

@Component({
  selector: 'app-method-skill-razlozhit-rabotu',
  templateUrl: './skills/razlozhit-rabotu.html',
})
class MethodSkillRazlozhitRabotu {}

@Component({
  selector: 'app-method-skill-izmenit-i-proverit',
  templateUrl: './skills/izmenit-i-proverit.html',
})
class MethodSkillIzmenitIProverit {}

@Component({
  selector: 'app-method-skill-prinyat-rezultat',
  templateUrl: './skills/prinyat-rezultat.html',
})
class MethodSkillPrinyatRezultat {}

@Component({
  selector: 'app-method-skill-razobrat-progon',
  templateUrl: './skills/razobrat-progon.html',
})
class MethodSkillRazobratProgon {}

@Component({
  selector: 'app-method-skill-vesti-reviziyu',
  templateUrl: './skills/vesti-reviziyu.html',
})
class MethodSkillVestiReviziyu {}

export const methodTopicContent: Record<
  MethodTopicSection,
  Partial<Record<string, Type<unknown>>>
> = {
  methodology: {
    'methodology-introduction': MethodologyIntroduction,
    definition: MethodologyDefinition,
    testing: MethodologyTesting,
    planning: MethodologyPlanning,
    delivery: MethodologyDelivery,
    'review-and-testing': MethodologyReviewAndTesting,
    acceptance: MethodologyAcceptance,
    retrospective: MethodologyRetrospective,
    'working-with-errors': MethodologyWorkingWithErrors,
  },
  guides: {
    introduction: MethodGuidesIntroduction,
    harness: MethodGuidesHarness,
    'agents-md': MethodGuidesAgentsMd,
    antislop: MethodGuidesAntislop,
    'token-budget': MethodGuidesTokenBudget,
    'quality-metrics': MethodGuidesQualityMetrics,
    'production-monitoring': MethodGuidesProductionMonitoring,
    'automation-then-and-now': MethodGuidesAutomationThenAndNow,
  },
  skills: {
    'razobrat-zadachu': MethodSkillRazobratZadachu,
    'opisat-povedenie': MethodSkillOpisatPovedenie,
    'razlozhit-rabotu': MethodSkillRazlozhitRabotu,
    'izmenit-i-proverit': MethodSkillIzmenitIProverit,
    'prinyat-rezultat': MethodSkillPrinyatRezultat,
    'razobrat-progon': MethodSkillRazobratProgon,
    'vesti-reviziyu': MethodSkillVestiReviziyu,
  },
};
