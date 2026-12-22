import { Component, input } from '@angular/core';
import { Experience } from '../../models/experience.models';

@Component({
  selector: 'app-experience-item',
  standalone: true,
  templateUrl: './experience-item.component.html',
})
export class ExperienceItemComponent {
  readonly experience = input.required<Experience>();
}
