import { Component } from '@angular/core';
import { experiences } from '../../content/experience.data';
import { ExperienceItemComponent } from '../../shared/experience-item/experience-item.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [ExperienceItemComponent],
  templateUrl: './experience.component.html',
})
export class ExperienceComponent {
  protected readonly experiences = experiences;
}
