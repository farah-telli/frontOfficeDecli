import { Component, OnInit } from '@angular/core';
import { ChildService, Parent, CreateParentRequest, CreateChildRequest } from '../../services/ChildService';
import { FormBuilder, FormGroup, Validators, FormArray, AbstractControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/AuthService';

@Component({
  selector: 'app-team-regulation',
  imports: [CommonModule, FormsModule, ReactiveFormsModule,RouterModule],
  templateUrl: './team-regulation.component.html',
  styleUrls: ['./team-regulation.component.css']
})
export class TeamRegulationComponent implements OnInit {

  currentPage = 1;
  itemsPerPage = 5; 
  totalPages = 1;
  searchTerm = '';

  startDate: string | null = null;
  endDate: string | null = null;

  paginatedParents: Parent[] = [];
  parents: Parent[] = [];
  isLoading = false;
  error: string | null = null;

  showAddParentModal = false;
  showAddChildModal = false;

  addParentForm: FormGroup;
  addChildForm: FormGroup;

   
  constructor(private childService: ChildService, private fb: FormBuilder,   private router: Router,
    private authService: AuthService) {
    this.addParentForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\+?[0-9]{8,15}$/)]],
      password: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      children: this.fb.array([])
    });

    this.addChildForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.maxLength(50)]],
      sexe: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(0), Validators.max(18)]],
      parentId: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadParents();
  }

  loadParents(): void {
    this.isLoading = true;
    this.error = null;
    this.childService.getAllParents().subscribe({
      next: (parents: Parent[]) => {
        this.parents = Array.isArray(parents) ? parents : [];
        this.currentPage = 1;
        this.calculatePagination();
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des parents: ' + err.message;
        this.parents = [];
        this.isLoading = false;
      }
    });
  }

  get filteredParents(): Parent[] {
    if (!this.searchTerm) return this.parents;
    const term = this.searchTerm.toLowerCase();
    return this.parents.filter(parent =>
      parent.firstName.toLowerCase().includes(term) ||
      parent.lastName.toLowerCase().includes(term) ||
      parent.email.toLowerCase().includes(term) ||
      parent.phone.includes(term) ||
      (parent.children?.some(child =>
        child.firstName.toLowerCase().includes(term) ||
        child.lastName.toLowerCase().includes(term)
      ))
    );
  }

  calculatePagination() {
    this.totalPages = Math.ceil(this.filteredParents.length / this.itemsPerPage);
    this.updatePaginatedParents();
  }

  updatePaginatedParents() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    this.paginatedParents = this.filteredParents.slice(startIndex, startIndex + this.itemsPerPage);
  }

  goPrev() { if (this.currentPage > 1) { this.currentPage--; this.updatePaginatedParents(); } }
  goNext() { if (this.currentPage < this.totalPages) { this.currentPage++; this.updatePaginatedParents(); } }
  goToPage(page: number) { if (page >= 1 && page <= this.totalPages) { this.currentPage = page; this.updatePaginatedParents(); } }
  onSearchChange() { this.currentPage = 1; this.calculatePagination(); }

  get childrenControls(): FormArray { return this.addParentForm.get('children') as FormArray; }
  addChild(): void {
    this.childrenControls.push(this.fb.group({
      firstName: ['', [Validators.required, Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.maxLength(50)]],
      sexe: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(0), Validators.max(18)]]
    }));
  }
  removeChild(index: number): void { this.childrenControls.removeAt(index); }

  openAddParentModal(): void { this.showAddParentModal = true; this.addParentForm.reset(); this.childrenControls.clear(); this.addChild(); }
  closeAddParentModal(): void { this.showAddParentModal = false; this.addParentForm.reset(); this.childrenControls.clear(); }

  openAddChildModal(parentId?: number): void { this.showAddChildModal = true; this.addChildForm.reset({ parentId: parentId || null }); }
  closeAddChildModal(): void { this.showAddChildModal = false; this.addChildForm.reset(); }

  onAddParent(): void {
    if (this.addParentForm.invalid) { this.markFormGroupTouched(this.addParentForm); return; }
    const parentData: CreateParentRequest = this.addParentForm.value;
    this.childService.addParent(parentData).subscribe({
      next: (parent: Parent) => { this.parents.push(parent); this.closeAddParentModal(); this.calculatePagination(); },
      error: (err) => alert('Erreur lors de l\'ajout du parent: ' + err.message)
    });
  }

  onAddChild(): void {
    if (this.addChildForm.invalid) { this.markFormGroupTouched(this.addChildForm); return; }
    const formValue = this.addChildForm.value;
    const childData: CreateChildRequest = {
      firstName: formValue.firstName,
      lastName: formValue.lastName,
      sexe: formValue.sexe,
      age: formValue.age
    };
    this.childService.addChildToParent(formValue.parentId, childData).subscribe({
      next: () => { alert('Enfant ajouté avec succès'); this.closeAddChildModal(); this.loadParents(); },
      error: (err) => alert('Erreur lors de l\'ajout de l\'enfant: ' + err.message)
    });
  }

  toggleParentStatus(parent: Parent) {
    const newStatus = !parent.active;
    this.childService.toggleParentStatus(parent.id, newStatus).subscribe({
      next: () => { parent.active = newStatus; },
      error: (err) => alert("Erreur lors du changement de statut : " + err.message)
    });
  }

  filterByDate() {
    if (!this.startDate || !this.endDate) return;
    this.childService.getParentsByDate(this.startDate, this.endDate).subscribe({
      next: (data: any) => {
        this.parents = data.content || data;
        this.currentPage = 1;
        this.calculatePagination();
      },
      error: (err) => alert("Erreur lors du chargement des données : " + err.message)
    });
  }

  private markFormGroupTouched(formGroup: FormGroup | FormArray): void {
    Object.values(formGroup.controls).forEach(control => {
      if (control instanceof FormGroup || control instanceof FormArray) this.markFormGroupTouched(control);
      else { control.markAsTouched(); control.markAsDirty(); }
    });
  }

  trackByParentId(index: number, parent: Parent): number { return parent.id; }

  isFieldInvalid(control: AbstractControl | null, fieldName?: string): boolean {
    if (!control) return false;
    if (fieldName && control instanceof FormGroup) {
      const field = control.get(fieldName);
      return !!(field && field.invalid && (field.touched || field.dirty));
    } else return !!(control.invalid && (control.touched || control.dirty));
  }

  getFieldError(control: AbstractControl | null, fieldName?: string): string {
    if (!control) return '';
    let fieldErrors = null;
    if (fieldName && control instanceof FormGroup) {
      const field = control.get(fieldName);
      fieldErrors = field?.errors;
      if (!field || !fieldErrors || !(field.touched || field.dirty)) return '';
    } else {
      fieldErrors = control.errors;
      if (!fieldErrors || !(control.touched || control.dirty)) return '';
    }
    if (fieldErrors) {
      if (fieldErrors['required']) return `${fieldName ?? 'Ce champ'} est obligatoire`;
      if (fieldErrors['email']) return 'Format d\'email invalide';
      if (fieldErrors['pattern']) return fieldName === 'password' ? 'Le mot de passe doit contenir exactement 6 chiffres' : 'Format invalide';
      if (fieldErrors['min']) return 'Valeur trop petite';
      if (fieldErrors['max']) return 'Valeur trop grande';
      if (fieldErrors['maxlength']) return 'Trop de caractères';
    }
    return '';
  }


    logout() {
    this.authService.logout();
    alert('Déconnexion réussie');
    this.router.navigate(['/login']);
  }
}
