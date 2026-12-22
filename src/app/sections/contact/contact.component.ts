import { Component } from '@angular/core';
import { contactProfile } from '../../content/contact.data';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  protected readonly contact = contactProfile;
}
