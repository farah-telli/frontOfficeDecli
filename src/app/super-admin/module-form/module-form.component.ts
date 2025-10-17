import { Component } from '@angular/core';
import { ModuleService } from '../../services/ModuleService';
import { CoBuildSpaceService } from '../../services/CoBuildSpace';
import { ActivatedRoute, Router, RouterLink, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-module-form',
  standalone: true,
  imports: [
    RouterLink,
    CommonModule,
    RouterModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './module-form.component.html',
  styleUrls: ['./module-form.component.css']
})
export class ModuleFormComponent {
  isEdit = false;
  module: any = {
    id: null,
    title: '',
    description: '',
    coBuildSpaceId: null,
    jour: '', // simple string
    actif: true
  };
  cobuildSpaces: any[] = [];
  selectedFile: File | null = null;

  constructor(
    private moduleService: ModuleService,
    private cobuildService: CoBuildSpaceService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadCobuildSpaces();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.moduleService.getModuleById(+id).subscribe(data => {
        this.module = {
          ...data,
          coBuildSpaceId: data.coBuildSpaceId || null,
          jour: data.jour || '' // simple string
        };
      });
    }
  }

  loadCobuildSpaces(): void {
    this.cobuildService.getAll().subscribe(data => {
      this.cobuildSpaces = data;
    });
  }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  onSubmit(): void {
  const formData = new FormData();

  formData.append('module', new Blob([JSON.stringify({
    title: this.module.title,
    description: this.module.description,
    actif: this.module.actif,
    jour: this.module.jour,
    coBuildSpaceId: this.module.coBuildSpaceId
  })], { type: 'application/json' }));

  if (this.selectedFile) {
    formData.append('image', this.selectedFile);
  }

  if (this.isEdit) {
    this.moduleService.updateModule(this.module.id, formData).subscribe({
      next: () => {
        alert('Module mis à jour avec succès !');
        this.router.navigate(['/list-modules']);
      },
      error: err => {
        console.error(err);
        alert('Erreur lors de la mise à jour du module.');
      }
    });
  } else {
    this.moduleService.createModule(formData).subscribe({
      next: (newModule) => {
        alert('Module ajouté avec succès ✅');
        this.router.navigateByUrl('/list-modules', { skipLocationChange: true }).then(() => {
          this.router.navigate(['/list-modules']);
        });
      },
      error: err => {
        console.error(err);
        alert('❌ Erreur lors de la création du module.');
      }
    });
  }
}


  logout(): void {
    this.router.navigate(['/login']);
  }
}
