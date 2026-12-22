import { Component } from '@angular/core';
import { aboutProfile } from '../../content/profile.data';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
})
export class AboutComponent {
  protected readonly about = aboutProfile;
}
