import { Component } from '@angular/core';
import { projects } from '../../content/projects.data';
import { ProjectCardComponent } from '../../shared/project-card/project-card.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ProjectCardComponent],
  templateUrl: './projects.component.html',
})
export class ProjectsComponent {
  protected readonly featuredProjects = projects.filter((project) => project.featured);
  protected readonly additionalProjects = projects.filter((project) => !project.featured);
}
