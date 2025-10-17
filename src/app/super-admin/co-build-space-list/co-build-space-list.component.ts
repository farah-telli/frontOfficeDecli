import { Component } from '@angular/core';
import { CoBuildSpaceService } from '../../services/CoBuildSpace';
import { CoBuildSpace } from '../../models/CobuildSpace';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterLink } from '@angular/router';

@Component({
  selector: 'app-co-build-space-list',
  imports: [RouterLink, CommonModule, RouterModule, FormsModule],
  templateUrl: './co-build-space-list.component.html',
  styleUrls: ['./co-build-space-list.component.css']
})
export class CoBuildSpaceListComponent {
  spaces: CoBuildSpace[] = [];
  filteredSpaces: CoBuildSpace[] = [];
  searchTerm: string = '';
  selectedActive: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 1;

  constructor(private service: CoBuildSpaceService, private router: Router) {}

  ngOnInit(): void {
    this.loadSpaces();
  }

  loadSpaces(): void {
    this.service.getAll().subscribe((data: CoBuildSpace[]) => {
      this.spaces = data;
      this.applyFilter();
    });
  }

  applyFilter(): void {
    this.filteredSpaces = this.spaces.filter(space => {
      const matchesSearch = space.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesActive = this.selectedActive === '' || space.actif.toString() === this.selectedActive;
      return matchesSearch && matchesActive;
    });
    this.totalPages = Math.ceil(this.filteredSpaces.length / this.itemsPerPage);
    this.currentPage = 1; 
  }

  filterSpaces(): void {
    this.applyFilter();
  }

  get paginatedSpaces(): CoBuildSpace[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.filteredSpaces.slice(start, end);
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  goToAddSpace(): void {
    this.router.navigate(['/add-space']);
  }

  editSpace(space: CoBuildSpace): void {
    if (space.spaceId) {
      this.router.navigate(['/edit-space', space.spaceId]);
    }
  }

  deleteSpace(id?: number): void {
    if (id && confirm('Voulez-vous vraiment supprimer cet espace ?')) {
      this.service.delete(id).subscribe(() => this.loadSpaces());
    }
  }

  logout(): void {
    this.router.navigate(['/login']);
  }
}
