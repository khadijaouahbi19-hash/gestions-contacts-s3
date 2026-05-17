import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-formulaire-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulaire-contact.html'
})
export class FormulaireContactComponent {
  @Output() contactAjoute = new EventEmitter<Contact>();

  newContact: Contact = {
    nom: '',
    email: '',
    actif: true,
    score: 10,
    role: 'user'
  };

  roles = ['admin', 'user', 'guest'];

  ajouter(): void {
    if (this.newContact.nom.trim() && this.newContact.email.trim()) {
      this.contactAjoute.emit({ ...this.newContact });
      this.resetForm();
    }
  }

  resetForm(): void {
    this.newContact = {
      nom: '',
      email: '',
      actif: true,
      score: 10,
      role: 'user'
    };
  }
}