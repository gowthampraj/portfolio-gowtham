import { Component } from '@angular/core';
import { education } from '../../content/education.data';

@Component({
  selector: 'app-education',
  standalone: true,
  templateUrl: './education.component.html',
})
export class EducationComponent {
  protected readonly education = education;
}
