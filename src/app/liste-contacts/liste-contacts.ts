import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../contact.service';
import { Contact } from '../contact.interface';
import { SurvolDirective } from '../survol.directive';
import { HighlightDirective } from '../highlight-directive';
import { InitialesPipe } from '../initiales-pipe';
import { MentionPipe } from '../mention-pipe';

@Component({
  selector: 'app-liste-contacts',
  standalone: true,
  imports: [CommonModule, SurvolDirective, HighlightDirective, InitialesPipe, MentionPipe],
  templateUrl: './liste-contacts.html',
  styleUrls: ['./liste-contacts.css']
})
export class ListeContactsComponent implements OnInit {
  contacts: Contact[] = [];
  filterActif: boolean | null = null;
  today: Date = new Date();

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.contacts = this.contactService.getAll();
  }

  get contactsFiltres(): Contact[] {
    if (this.filterActif === null) return this.contacts;
    return this.contacts.filter(c => c.actif === this.filterActif);
  }

  supprimer(email: string): void {
    if (confirm('Supprimer ce contact ?')) {
      this.contactService.supprimer(email);
      this.contacts = this.contactService.getAll();
    }
  }

  toggleActif(email: string): void {
    this.contactService.toggleActif(email);
    this.contacts = this.contactService.getAll();
  }

  setFilter(value: boolean | null): void {
    this.filterActif = value;
  }
}