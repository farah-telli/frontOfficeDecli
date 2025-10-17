import { Component, OnInit } from '@angular/core';
import { ParentService } from '../../services/ParentService';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-parent-account',
  imports: [CommonModule, FormsModule, ReactiveFormsModule,RouterModule],
  templateUrl: './parent-account.component.html',
  styleUrls: ['./parent-account.component.css']
})
export class ParentAccountComponent implements OnInit {
  parents: any[] = [];
  paginatedParents: any[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  pageSize: number = 6;
  totalPages: number = 0;

  searchName: string = '';
  searchEmail: string = '';
  searchStatus: string = '';
  startDate: string = '';
  endDate: string = '';
statusFilter: string = ''; // "true", "false" ou ""


  constructor(private parentService: ParentService, private http: HttpClient) {}

  ngOnInit(): void {
    this.loadParents();
  }

  loadParents(): void {
    this.parentService.getAllParents(this.currentPage - 1, this.pageSize, this.searchTerm)
      .subscribe(res => {
        this.parents = res.content;
        this.totalPages = res.totalPages;
        this.paginatedParents = this.parents;
      });
  }

  onSearchChange(): void {
    this.currentPage = 1;
    this.loadParents();
  }



filterByDate() {
  // Vérifier que les deux dates sont renseignées
  if (!this.startDate || !this.endDate) return;

  this.parentService.filterByDate(this.startDate, this.endDate).subscribe({
    next: (data: any) => {
      this.parents = data.content || data; // prendre content si présent
      this.currentPage = 1;                // réinitialiser la page
    },
    error: (err) => {
      alert("Erreur lors du chargement des données : " + err.message);
    }
  });
}


  toggleParentStatus(parent: any) {
    this.parentService.toggleAccount(parent.id).subscribe({
      next: (res: any) => {
        // Met à jour le statut actif localement
        parent.active = res.active;
      },
      error: (err) => {
        console.error("Erreur lors de la mise à jour du statut", err);
      }
    });
  }


  goPrev(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadParents();
    }
  }

  goNext(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadParents();
    }
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.loadParents();
  }

  trackByParentId(index: number, item: any): number {
    return item.id;
  }

  logout(): void {
  }
}
