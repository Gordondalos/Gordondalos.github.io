import { Component } from '@angular/core';
import { methodGroups } from '../method-flow';

@Component({
  selector: 'app-method-skills',
  templateUrl: './method-skills.html',
})
export class MethodSkills {
  protected readonly groups = methodGroups;
}
