import { Component, signal } from '@angular/core';
import { navigationItems, profile } from '../../content/profile.data';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  protected readonly profile = profile;
  protected readonly navigationItems = navigationItems;
  protected readonly menuOpen = signal(false);

  protected closeMenu(button?: HTMLButtonElement): void {
    this.menuOpen.set(false);
    button?.focus();
  }
}