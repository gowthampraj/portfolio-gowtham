import { Component } from '@angular/core';
import { profile } from '../../content/profile.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  protected readonly profile = profile;
}