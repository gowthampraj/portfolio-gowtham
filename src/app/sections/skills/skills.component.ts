import { Component } from '@angular/core';
import { skillGroups } from '../../content/skills.data';
import { SkillGroupComponent } from '../../shared/skill-group/skill-group.component';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [SkillGroupComponent],
  templateUrl: './skills.component.html',
})
export class SkillsComponent {
  protected readonly skillGroups = skillGroups;
}
