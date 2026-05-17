import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from './contact.service';
import { Contact } from './contact.interface';
import { ListeContactsComponent } from './liste-contacts/liste-contacts';
import { FormulaireContactComponent } from './formulaire-contact/formulaire-contact';
import { StatsContactsComponent } from './stats-contacts/stats-contacts';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ListeContactsComponent,
    FormulaireContactComponent,
    StatsContactsComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  title = 'Gestionnaire de Contacts';

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    console.log('App initialisée. Contacts :', this.contactService.getAll().length);
  }

  onContactAjoute(contact: Contact): void {
    this.contactService.ajouter(contact);
    console.log('Contact ajouté :', contact.nom);
  }
}