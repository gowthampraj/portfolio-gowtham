import { Component, input } from '@angular/core';
import { SkillGroup } from '../../models/skill.models';

@Component({
  selector: 'app-skill-group',
  standalone: true,
  templateUrl: './skill-group.component.html',
})
export class SkillGroupComponent {
  readonly group = input.required<SkillGroup>();
}
