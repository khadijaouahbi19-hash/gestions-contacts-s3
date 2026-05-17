import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../contact.service';

@Component({
  selector: 'app-stats-contacts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats-contacts.html'
})
export class StatsContactsComponent implements OnInit {
  totalContacts: number = 0;
  totalActifs: number = 0;
  totalInactifs: number = 0;
  scoreMoyen: number = 0;
  tauxActivite: number = 0;
   today: Date = new Date();

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.mettreAJourStats();
  }

  mettreAJourStats(): void {
    this.totalContacts = this.contactService.getAll().length;
    this.totalActifs = this.contactService.getActifs().length;
    this.totalInactifs = this.totalContacts - this.totalActifs;
    this.scoreMoyen = this.contactService.getScoreMoyen();
    this.tauxActivite = this.contactService.getTauxActivite();
  }

  get couleurBarre(): string {
    if (this.tauxActivite >= 70) return '#4CAF50';
    if (this.tauxActivite >= 40) return '#FF9800';
    return '#F44336';
  }

  get couleurScore(): string {
    if (this.scoreMoyen >= 16) return '#4CAF50';
    if (this.scoreMoyen >= 12) return '#FF9800';
    return '#F44336';
  }
}