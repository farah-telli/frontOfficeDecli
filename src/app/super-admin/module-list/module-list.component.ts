import { Component } from '@angular/core';
import { ModuleService } from '../../services/ModuleService';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-module-list',
  imports: [FormsModule, CommonModule, RouterLink, RouterModule],
  templateUrl: './module-list.component.html',
  styleUrls: ['./module-list.component.css']
})
export class ModuleListComponent {
  modules: any[] = [];
  filteredModules: any[] = [];
  searchTerm: string = '';
  currentPage: number = 1; // page 1 pour l'affichage
  pageSize: number = 10;
  pagesArray: number[] = [];

  constructor(private moduleService: ModuleService, private router: Router) {}

  ngOnInit() {
    this.loadModules();
  }

  loadModules() {
    this.moduleService.getAllModule().subscribe((data: any) => {
      this.modules = data.content || data; 
      this.applyFilterAndPagination();
    });
  }

  filterModules() {
    this.currentPage = 1; 
    this.applyFilterAndPagination();
  }

  applyFilterAndPagination() {
    const term = this.searchTerm.toLowerCase();
    this.filteredModules = this.modules.filter(m =>
      m.title.toLowerCase().includes(term)
    );

    const totalPages = Math.ceil(this.filteredModules.length / this.pageSize);
    this.pagesArray = Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  get paginatedModules() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredModules.slice(start, start + this.pageSize);
  }

  changePage(page: number) {
    this.currentPage = page;
  }

  goToAddModule() {
    this.router.navigate(['/add-module']);
  }

  editModule(module: any) {
    this.router.navigate(['/edit-module', module.id]);
  }

  deleteModule(id: number) {
    if (confirm('Voulez-vous vraiment supprimer ce module ?')) {
      this.moduleService.deleteModule(id).subscribe(() => this.loadModules());
    }
  }

  toggleActivation(module: any) {
    if (module.actif) {
      this.moduleService.deactivateModule(module.id).subscribe(() => this.loadModules());
    } else {
      this.moduleService.activateModule(module.id).subscribe(() => this.loadModules());
    }
  }

  logout() {
    this.router.navigate(['/login']);
  }
}
